import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, X } from 'lucide-react';
import { CLINIC_CONFIG, getTreatmentBySlug } from '../config/clinic';
import type { BranchLocation } from '../config/clinic';
import { buildTelHref, buildWhatsAppHref, normalizePhoneDigits } from '../utils/clinicLogic';

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.93 11.93 0 0 0 5.84 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.41ZM12.07 21.84h-.01a9.86 9.86 0 0 1-5.02-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.87-9.92 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const treatmentMatch = pathname.match(/^\/treatments\/([^/]+)$/);
  const activeTreatment = treatmentMatch
    ? getTreatmentBySlug(treatmentMatch[1])
    : undefined;

  const isYerraguntlaPage = pathname.includes('/locations/yerraguntla');
  const orderedBranches: BranchLocation[] = isYerraguntlaPage
    ? [...CLINIC_CONFIG.locations].reverse()
    : CLINIC_CONFIG.locations;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [open]);

  const fabClasses =
    'inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#128C7E] hover:bg-[#0D7064] text-white shadow-[0_8px_24px_rgba(18,63,71,0.22)] border border-white/20 transition-all duration-150 hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123F47] focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[72px] right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end"
    >
      {open && (
        <div
          id="whatsapp-quick-contact"
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp and calling numbers for both branches"
          className="mb-3 w-[calc(100vw-2rem)] max-w-[340px] rounded-2xl bg-white border border-[#E6ECEF] shadow-[0_18px_44px_rgba(18,63,71,0.16)] overflow-hidden"
        >
          <div className="bg-[#123F47] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#128C7E] shrink-0">
                <WhatsAppGlyph className="w-4 h-4 text-white" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold leading-tight">
                  WhatsApp &amp; Call
                </p>
                <p className="text-[11px] text-white/75 leading-tight mt-0.5 truncate">
                  {activeTreatment
                    ? `Enquiry: ${activeTreatment.name}`
                    : 'Direct support for both branches'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 -mr-1 text-white/75 hover:text-white rounded-md transition-colors cursor-pointer"
              aria-label="Close contact options"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-3.5 space-y-3 bg-white max-h-[60vh] overflow-y-auto">
            {orderedBranches.map((branch) => {
              const branchDigits =
                CLINIC_CONFIG.whatsapp.branchNumbers[branch.id] ??
                normalizePhoneDigits(branch.phones[0].e164);

              const whatsappHref = buildWhatsAppHref({
                enabled: true,
                verifiedNumberDigits: branchDigits,
                branchName: branch.name,
                treatmentName: activeTreatment?.name,
              });

              return (
                <div
                  key={branch.id}
                  className="rounded-xl bg-[#F6F8F9] border border-[#E6ECEF] p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-[#122023]">
                      {branch.name}
                    </p>
                    {whatsappHref && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        aria-label={`Chat on WhatsApp with ${branch.name}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#128C7E] hover:bg-[#0D7064] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                      >
                        <WhatsAppGlyph className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </div>

                  <ul className="divide-y divide-[#E8EEF1] bg-white border border-[#E6ECEF] rounded-lg px-3">
                    {branch.phones.map((phone) => (
                      <li key={`${branch.id}-${phone.e164}`}>
                        <a
                          href={buildTelHref(phone.e164)}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between gap-3 py-2 text-xs hover:text-[#123F47] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2 font-semibold text-[#123F47] tabular-nums">
                            <Phone className="w-3.5 h-3.5 text-[#176B61] shrink-0" aria-hidden="true" />
                            <span>{phone.display}</span>
                          </span>
                          {phone.label && (
                            <span className="text-[11px] text-[#526266] truncate">
                              {phone.label}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5 group/fab">
        {!open && (
          <span
            aria-hidden="true"
            className="hidden md:inline-flex items-center px-3 py-1.5 rounded-md bg-[#123F47] text-white text-xs font-medium tracking-[0.01em] shadow-md whitespace-nowrap opacity-0 translate-x-1 pointer-events-none transition-all duration-150 group-hover/fab:opacity-100 group-hover/fab:translate-x-0 group-focus-within/fab:opacity-100 group-focus-within/fab:translate-x-0"
          >
            WhatsApp &amp; Call
          </span>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={
            open
              ? 'Close WhatsApp and calling options'
              : 'Open WhatsApp and calling options for both branches'
          }
          aria-expanded={open}
          aria-controls="whatsapp-quick-contact"
          className={fabClasses}
        >
          {open ? (
            <X className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
          ) : (
            <WhatsAppGlyph className="w-6 h-6 md:w-7 md:h-7" />
          )}
        </button>
      </div>
    </div>
  );
}
