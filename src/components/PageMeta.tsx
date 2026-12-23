import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CLINIC_CONFIG } from '../config/clinic';

interface PageMetaProps {
  title: string;
  description: string;
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function PageMeta({ title, description }: PageMetaProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : CLINIC_CONFIG.brand.domain;
    const canonicalUrl = `${origin}${pathname}`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }, [title, description, pathname]);

  return null;
}
