import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, MapPin, Phone, X } from 'lucide-react';
import { getLocationById } from '../config/clinic';
import type { BranchId } from '../config/clinic';
import { buildTelHref } from '../utils/clinicLogic';

type ActiveSheet = null | 'call' | 'directions';

export function MobileActionBar() {
  const { pathname } = useLocation();
  const [sheet, setSheet] = useState<ActiveSheet>(null);

  const activeBranchId: BranchId = pathname.includes('/locations/yerraguntla')
    ? 'yerraguntla'
    : 'proddatur';
  const activeBranch = getLocationById(activeBranchId);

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
              sheet === 'call' ? 'Call clinic support lines' : 'Clinic directions'
            }
            className="w-full bg-white rounded-t-xl border-t border-[#E6ECEF] p-5 pb-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E8EEF1]">
              <h2 className="font-display text-base font-semibold text-[#122023]">
                {sheet === 'call' && `Call ${activeBranch.shortName} Branch`}
                {sheet === 'directions' && `${activeBranch.shortName} Directions`}
              </h2>
              <button
                type="button"
                onClick={() => setSheet(null)}
                className="p-2 -mr-2 text-[#526266] hover:text-[#123F47]"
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
                    className="flex items-center justify-between px-4 py-3 border border-[#E6ECEF] rounded-lg text-sm font-medium text-[#123F47] hover:bg-[#F6F8F9] tabular-nums"
                  >
                    <span>{phone.display}</span>
                    <span className="text-xs text-[#526266]">{phone.label ?? 'Tap to call'}</span>
                  </a>
                ))}
                <Link
                  to="/locations"
                  onClick={() => setSheet(null)}
                  className="block text-center pt-2 text-xs font-medium text-[#176B61] underline underline-offset-4"
                >
                  View all branches &amp; numbers
                </Link>
              </div>
            )}

            {sheet === 'directions' && (
              <div className="mt-4 space-y-4">
                {activeBranch.directionsUrl ? (
                  <>
                    <p className="text-sm leading-relaxed text-[#122023]">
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
                    <p className="text-sm leading-relaxed text-[#526266]">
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
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/98 border-t border-[#E6ECEF] grid grid-cols-3"
      >
        <button
          type="button"
          onClick={() => setSheet('call')}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F6F8F9]"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Call</span>
        </button>

        <Link
          to={`/contact?branch=${activeBranch.id}#request-appointment`}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] border-x border-[#E8EEF1] active:bg-[#F6F8F9]"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Book</span>
        </Link>

        {activeBranch.directionsUrl ? (
          <a
            href={activeBranch.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F6F8F9]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Directions</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setSheet('directions')}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#123F47] active:bg-[#F6F8F9]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Directions</span>
          </button>
        )}
      </nav>
    </>
  );
}
