import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  generateEnquiryReference,
  getLocalTodayIso,
  validateAppointmentEnquiry,
} from './src/utils/clinicLogic.ts';
import type { AppointmentEnquiryInput } from './src/utils/clinicLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CLINIC_ROUTES = [
  '/',
  '/about',
  '/doctors',
  '/treatments',
  '/treatments/dental-implants',
  '/treatments/root-canal-treatment',
  '/treatments/cosmetic-dentistry',
  '/treatments/braces-and-orthodontics',
  '/treatments/gum-treatment',
  '/treatments/teeth-cleaning',
  '/treatments/dental-fillings',
  '/treatments/teeth-whitening',
  '/treatments/tooth-extractions',
  '/locations',
  '/locations/proddatur',
  '/locations/yerraguntla',
  '/contact',
  '/privacy',
];

function buildSitemapXml(baseUrl: string): string {
  const normalizedBase = baseUrl.replace(/\/$/, '');
  const urls = CLINIC_ROUTES.map(
    (route) => `  <url>
    <loc>${normalizedBase}${route}</loc>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/treatments/') ? '0.8' : '0.7'}</priority>
  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Cache optimized images and static media aggressively across dev and prod.
  app.use('/assets', (_req, res, next) => {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    next();
  });

  app.get('/robots.txt', (_req, res) => {
    const baseUrl = (process.env.APP_URL || 'https://harshithadental.com').replace(/\/$/, '');
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (_req, res) => {
    const baseUrl = process.env.APP_URL || 'https://harshithadental.com';
    res.type('application/xml').send(buildSitemapXml(baseUrl));
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  /**
   * Appointment enquiry endpoint.
   * Validates fields strictly and returns a non-confirmed enquiry acknowledgement.
   * Integration point: configure APPOINTMENT_WEBHOOK_URL in environment variables
   * to forward validated enquiries to clinic email, CRM, or Google Sheets webhook.
   */
  app.post('/api/appointments', async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const input: AppointmentEnquiryInput = {
      patientName: typeof body.patientName === 'string' ? body.patientName.trim() : '',
      phone: typeof body.phone === 'string' ? body.phone.trim() : '',
      branch:
        body.branch === 'proddatur' || body.branch === 'yerraguntla' ? body.branch : '',
      treatment: typeof body.treatment === 'string' ? body.treatment.trim() : '',
      preferredDate: typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '',
      preferredTime: typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '',
      message: typeof body.message === 'string' ? body.message.trim().slice(0, 1000) : '',
    };

    const errors = validateAppointmentEnquiry(input, getLocalTodayIso());
    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields before submitting.',
        errors,
      });
      return;
    }

    const branchId = input.branch as 'proddatur' | 'yerraguntla';
    const referenceId = generateEnquiryReference(branchId);
    const receivedAt = new Date().toISOString();

    const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL;
    let forwarded = false;

    if (webhookUrl) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referenceId,
            receivedAt,
            clinic: 'Harshitha Dental Clinic',
            ...input,
          }),
        });
        forwarded = webhookRes.ok;
        if (!webhookRes.ok) {
          console.error('Appointment webhook returned non-OK status:', webhookRes.status);
        }
      } catch (err) {
        console.error('Appointment webhook request failed:', err);
      }
    }

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      branch: branchId,
      deliveryMode: webhookUrl ? (forwarded ? 'webhook' : 'webhook_fallback') : 'preview',
      notice:
        'Your appointment enquiry has been recorded. This is a request only—our clinic team will call you to confirm slot availability.',
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const COMPRESSIBLE_EXT = /\.(?:html|js|mjs|css|svg|json|xml|txt)$/i;

    app.use((req, res, next) => {
      if (
        req.method !== 'GET' ||
        !COMPRESSIBLE_EXT.test(req.path || '') ||
        !/\bgzip\b/.test(String(req.headers['accept-encoding'] || ''))
      ) {
        next();
        return;
      }

      const filePath = path.join(distDir, req.path === '/' ? 'index.html' : req.path);
      if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        next();
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const mimeMap: Record<string, string> = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.mjs': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.json': 'application/json; charset=utf-8',
        '.xml': 'application/xml; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
      };
      res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader(
        'Cache-Control',
        ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable'
      );
      fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
    });

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1y',
        immutable: true,
        setHeaders: (res, servedPath) => {
          if (servedPath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );

    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Harshitha Dental Clinic server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
