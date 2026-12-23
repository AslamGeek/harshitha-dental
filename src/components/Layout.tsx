import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';
import { FloatingWhatsApp } from './FloatingWhatsApp';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      // Defer slightly to ensure routed view has mounted before scrolling & focusing.
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (targetId === 'request-appointment') {
            const firstInput = el.querySelector<HTMLElement>(
              'input, select, textarea, button'
            );
            if (firstInput) {
              firstInput.focus({ preventScroll: true });
            }
          }
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#122023]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#123F47] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingWhatsApp />
    </div>
  );
}
