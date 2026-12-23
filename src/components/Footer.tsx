import { Link } from 'react-router-dom';
import { CLINIC_CONFIG } from '../config/clinic';
import { buildTelHref, formatWorkingHoursLine } from '../utils/clinicLogic';

export function Footer() {
  const socialEntries = [
    { label: 'Instagram', href: CLINIC_CONFIG.social.instagram },
    { label: 'Facebook', href: CLINIC_CONFIG.social.facebook },
    { label: 'YouTube', href: CLINIC_CONFIG.social.youtube },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  return (
    <footer className="bg-[#123F47] text-white border-t border-[#1D545E] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block"
              aria-label={`${CLINIC_CONFIG.brand.fullLegalName} – Home`}
            >
              {CLINIC_CONFIG.brand.logoUrl ? (
                <span className="inline-flex items-center bg-white rounded-md px-3 py-2">
                  <img
                    src={CLINIC_CONFIG.brand.logoUrl}
                    width={310}
                    height={147}
                    loading="lazy"
                    decoding="async"
                    alt={CLINIC_CONFIG.brand.logoAlt}
                    className="h-10 w-auto object-contain"
                  />
                </span>
              ) : (
                <span className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
                  {CLINIC_CONFIG.brand.fullLegalName}
                </span>
              )}
            </Link>
            <p className="mt-4 text-sm leading-[1.65] text-white/75 max-w-sm">
              {CLINIC_CONFIG.brand.shortDescription}
            </p>
            <div className="mt-6 pt-6 border-t border-white/15">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9D5CB] mb-2">
                Working Hours
              </p>
              <div className="space-y-1.5 text-sm text-white/85 tabular-nums">
                {CLINIC_CONFIG.workingHours.groups.map((group) => (
                  <p key={group.days}>{formatWorkingHoursLine(group)}</p>
                ))}
              </div>
            </div>
            {socialEntries.length > 0 && (
              <div className="mt-6 flex items-center gap-4 text-sm text-white/80">
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9D5CB] mb-4">
              Clinic
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/locations" className="hover:text-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/contact#request-appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9D5CB] mb-4">
              Treatments
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {CLINIC_CONFIG.treatments.slice(0, 6).map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    to={`/treatments/${treatment.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/treatments"
                  className="text-[#A9D5CB] hover:text-white transition-colors font-medium"
                >
                  View all treatments
                </Link>
              </li>
            </ul>
          </div>

          {/* Branches */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9D5CB] mb-4">
              Locations &amp; Support
            </h2>
            <div className="space-y-5 text-sm text-white/80">
              {CLINIC_CONFIG.locations.map((loc) => (
                <div key={loc.id}>
                  <Link
                    to={loc.route}
                    className="font-medium text-white hover:text-[#A9D5CB] transition-colors"
                  >
                    {loc.name}
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    {loc.addressPending
                      ? 'Street address pending confirmation'
                      : loc.fullAddress}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 tabular-nums text-xs">
                    {loc.phones.map((phone) => (
                      <a
                        key={`${loc.id}-${phone.e164}`}
                        href={buildTelHref(phone.e164)}
                        className="text-white/90 hover:text-white underline underline-offset-4 decoration-white/30"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {CLINIC_CONFIG.brand.fullLegalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact#request-appointment" className="hover:text-white transition-colors">
              Appointment Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
