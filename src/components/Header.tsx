import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F4EF]/95 backdrop-blur-sm border-b border-[#DCDAD0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Clinic logo */}
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0"
          aria-label={`${CLINIC_CONFIG.brand.fullLegalName} – Home`}
        >
          {CLINIC_CONFIG.brand.logoUrl ? (
            <img
              src={CLINIC_CONFIG.brand.logoUrl}
              alt={CLINIC_CONFIG.brand.logoAlt}
              className="h-9 md:h-11 w-auto object-contain mix-blend-multiply"
            />
          ) : (
            <span className="font-display text-[17px] md:text-[19px] font-semibold tracking-[-0.02em] text-[#123F47]">
              {CLINIC_CONFIG.brand.name}
            </span>
          )}
        </Link>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.to || (item.to !== '/' && pathname.startsWith(`${item.to}/`));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                  active
                    ? 'text-[#123F47] border-[#123F47]'
                    : 'text-[#565F5F] border-transparent hover:text-[#123F47] hover:border-[#74B7A9]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action / mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] transition-colors rounded-md whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#123F47] hover:bg-[#ECEAE2] rounded-md transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DCDAD0] bg-[#FFFFFF] px-5 py-4"
        >
          <ul className="divide-y divide-[#ECEAE2]">
            <li>
              <Link
                to="/"
                className={`block py-3 text-base font-medium ${
                  pathname === '/' ? 'text-[#123F47]' : 'text-[#252C2C]'
                }`}
              >
                Home
              </Link>
            </li>
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.to || (item.to !== '/' && pathname.startsWith(`${item.to}/`));
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`block py-3 text-base font-medium ${
                      active ? 'text-[#123F47]' : 'text-[#252C2C]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-2">
            <Link
              to="/contact"
              className="flex items-center justify-center w-full py-3 px-4 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors"
            >
              Book an Appointment
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
