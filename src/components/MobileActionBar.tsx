import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, MessageSquare, Phone, X } from 'lucide-react';
import { CLINIC_CONFIG, getLocationById } from '../config/clinic';
import type { BranchId } from '../config/clinic';
import { buildTelHref, buildWhatsAppHref } from '../utils/clinicLogic';

type ActiveSheet = null | 'call' | 'whatsapp' | 'directions';

export function MobileActionBar() {
  const { pathname } = useLocation();
  const [sheet, setSheet] = useState<ActiveSheet>(null);

  const activeBranchId: BranchId = pathname.includes('/locations/yerraguntla')
    ? 'yerraguntla'
    : 'proddatur';
  const activeBranch = getLocationById(activeBranchId);
  const whatsappHref = buildWhatsAppHref({
    enabled: CLINIC_CONFIG.whatsapp.enabled,
    verifiedNumberDigits: CLINIC_CONFIG.whatsapp.branchNumbers[activeBranchId],
    branchName: activeBranch.name,
  });

  return (
    <>
      {sheet && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-[#123F47]/40 backdrop-blur-[1px] flex items-end"
          onClick={() => setSheet(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              sheet === 'call'
                ? 'Call clinic support lines'
                : sheet === 'whatsapp'
                ? 'WhatsApp enquiry information'
                : 'Clinic directions'
            }
            className="w-full bg-white rounded-t-xl border-t border-[#DCDAD0] p-5 pb-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#ECEAE2]">
              <h2 className="font-display text-base font-semibold text-[#252C2C]">
                {sheet === 'call' && `Call ${activeBranch.shortName} Branch`}
                {sheet === 'whatsapp' && 'WhatsApp Enquiry'}
                {sheet === 'directions' && `${activeBranch.shortName} Directions`}
              </h2>
              <button
                type="button"
                onClick={() => setSheet(null)}
                className="p-2 -mr-2 text-[#565F5F] hover:text-[#123F47]"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {sheet === 'call' && (
              <div className="mt-4 space-y-2.5">
                {activeBranch.phones.map((phone) => (
                  <a
                    key={`${activeBranch.id}-${phone.e164}`}
                    href={buildTelHref(phone.e164)}
                    className="flex items-center justify-between px-4 py-3 border border-[#DCDAD0] rounded-lg text-sm font-medium text-[#123F47] hover:bg-[#F5F4EF] tabular-nums"
                  >
                    <span>{phone.display}</span>
                    <span className="text-xs text-[#565F5F]">{phone.label ?? 'Tap to call'}</span>
                  </a>
                ))}
                <Link
                  to="/locations"
                  onClick={() => setSheet(null)}
                  className="block text-center pt-2 text-xs font-medium text-[#2C5E54] underline underline-offset-4"
                >
                  View all branches &amp; numbers
                </Link>
              </div>
            )}

            {sheet === 'whatsapp' && (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-[#565F5F]">
                  {CLINIC_CONFIG.whatsapp.pendingNote}
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={buildTelHref(activeBranch.phones[0].e164)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#123F47] text-white text-sm font-medium tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {activeBranch.phones[0].display}</span>
                  </a>
                  <Link
                    to={`/contact?branch=${activeBranch.id}`}
                    onClick={() => setSheet(null)}
                    className="flex items-center justify-center py-3 px-4 rounded-md border border-[#DCDAD0] text-[#123F47] text-sm font-medium"
                  >
                    Send Appointment Enquiry
                  </Link>
                </div>
              </div>
            )}

            {sheet === 'directions' && (
              <div className="mt-4 space-y-4">
                {activeBranch.directionsUrl ? (
                  <>
                    <p className="text-sm leading-relaxed text-[#252C2C]">
                      {activeBranch.fullAddress}
                    </p>
                    <a
                      href={activeBranch.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#123F47] text-white text-sm font-medium"
                    >
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Google Maps</span>
                    </a>
                  </>
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-[#565F5F]">
                      {activeBranch.addressPendingNote}
                    </p>
                    <a
                      href={buildTelHref(activeBranch.phones[0].e164)}
                      className="flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#123F47] text-white text-sm font-medium tabular-nums"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call {activeBranch.phones[0].display}</span>
                    </a>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <nav
        aria-label="Quick clinic actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/98 border-t border-[#DCDAD0] grid grid-cols-3"
      >
        <button
          type="button"
          onClick={() => setSheet('call')}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F5F4EF]"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </button>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] border-x border-[#ECEAE2] active:bg-[#F5F4EF]"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setSheet('whatsapp')}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] border-x border-[#ECEAE2] active:bg-[#F5F4EF]"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}

        {activeBranch.directionsUrl ? (
          <a
            href={activeBranch.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F5F4EF]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Directions</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setSheet('directions')}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F5F4EF]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Directions</span>
          </button>
        )}
      </nav>
    </>
  );
}
