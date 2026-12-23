import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import type { BranchLocation } from '../config/clinic';
import { buildTelHref } from '../utils/clinicLogic';
import { WorkingHours } from './WorkingHours';

interface LocationCardProps {
  location: BranchLocation;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <article className="bg-white border border-[#E6ECEF] rounded-xl shadow-[0_2px_12px_rgba(18,63,71,0.03)] p-6 sm:p-8 flex flex-col justify-between h-full transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(18,63,71,0.07)]">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#176B61] uppercase tracking-[0.08em] mb-1.5">
              {location.region}
            </p>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
              <Link to={location.route} className="hover:text-[#123F47] transition-colors">
                {location.name}
              </Link>
            </h3>
          </div>
          <MapPin className="w-5 h-5 text-[#176B61] shrink-0 mt-1" aria-hidden="true" />
        </div>

        <div className="mt-5 text-sm leading-[1.65] text-[#526266]">
          {location.addressPending ? (
            <p className="p-4 bg-[#F6F8F9] border border-[#E6ECEF] rounded-lg text-[#122023]">
              {location.addressPendingNote}
            </p>
          ) : (
            <address className="not-italic space-y-0.5 text-[#122023]">
              {location.addressLines?.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-[#E8EEF1]">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#526266] mb-2.5">
            Branch Support Lines
          </p>
          <ul className="space-y-2 tabular-nums">
            {location.phones.map((phone) => (
              <li key={`${location.id}-${phone.e164}`}>
                <a
                  href={buildTelHref(phone.e164)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#176B61] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{phone.display}</span>
                  {phone.label && (
                    <span className="text-xs font-normal text-[#526266]">· {phone.label}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E8EEF1]">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#526266] mb-2.5">
            Clinic Hours
          </p>
          <WorkingHours compact />
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-[#E8EEF1] flex flex-wrap items-center gap-4">
        <Link
          to={location.route}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors whitespace-nowrap"
        >
          <span>Branch Details</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>

        {location.directionsUrl ? (
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#123F47] border border-[#E6ECEF] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to={`/contact?branch=${location.id}#request-appointment`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#123F47] border border-[#E6ECEF] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
          >
            <span>Enquire for Branch</span>
          </Link>
        )}
      </div>
    </article>
  );
}
