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
    <article className="bg-white border border-[#DCDAD0] rounded-lg p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#2C5E54] uppercase tracking-[0.08em] mb-1.5">
              {location.region}
            </p>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252C2C]">
              <Link to={location.route} className="hover:text-[#123F47] transition-colors">
                {location.name}
              </Link>
            </h3>
          </div>
          <MapPin className="w-5 h-5 text-[#2C5E54] shrink-0 mt-1" aria-hidden="true" />
        </div>

        <div className="mt-5 text-sm leading-[1.65] text-[#565F5F]">
          {location.addressPending ? (
            <p className="p-4 bg-[#F5F4EF] border border-[#DCDAD0] rounded-md text-[#252C2C]">
              {location.addressPendingNote}
            </p>
          ) : (
            <address className="not-italic space-y-0.5 text-[#252C2C]">
              {location.addressLines?.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-[#ECEAE2]">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#565F5F] mb-2.5">
            Branch Support Lines
          </p>
          <ul className="space-y-2 tabular-nums">
            {location.phones.map((phone) => (
              <li key={`${location.id}-${phone.e164}`}>
                <a
                  href={buildTelHref(phone.e164)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{phone.display}</span>
                  {phone.label && (
                    <span className="text-xs font-normal text-[#565F5F]">· {phone.label}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-[#ECEAE2]">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#565F5F] mb-2.5">
            Clinic Hours
          </p>
          <WorkingHours compact />
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-[#ECEAE2] flex flex-wrap items-center gap-4">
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
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#123F47] border border-[#DCDAD0] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to={`/contact?branch=${location.id}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#123F47] border border-[#DCDAD0] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
          >
            <span>Enquire for Branch</span>
          </Link>
        )}
      </div>
    </article>
  );
}
