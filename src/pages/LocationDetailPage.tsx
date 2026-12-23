import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { getLocationById, CLINIC_CONFIG } from '../config/clinic';
import type { BranchId } from '../config/clinic';
import { buildTelHref } from '../utils/clinicLogic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { WorkingHours } from '../components/WorkingHours';
import { ContactCTA } from '../components/ContactCTA';

interface LocationDetailPageProps {
  branchId: BranchId;
}

export function LocationDetailPage({ branchId }: LocationDetailPageProps) {
  const location = getLocationById(branchId);
  const otherBranch = CLINIC_CONFIG.locations.find((loc) => loc.id !== branchId);

  return (
    <>
      <PageMeta title={location.seoTitle} description={location.seoDescription} />

      <section className="pt-10 pb-14 md:pt-14 md:pb-20 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Locations', to: '/locations' },
              { label: location.shortName },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                headingLevel="h1"
                kicker={`${location.region} · Clinic Branch`}
                title={`Harshitha Dental Clinic — ${location.shortName}`}
                description={location.summary}
              />

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={`/contact?branch=${location.id}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Enquire at {location.shortName}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                {location.directionsUrl && (
                  <a
                    href={location.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#123F47] border border-[#DCDAD0] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DCDAD0] rounded-lg p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-[#565F5F] mb-2.5">
                  Address
                </h2>
                {location.addressPending ? (
                  <div className="p-4 bg-[#F5F4EF] border border-[#DCDAD0] rounded-md text-sm leading-relaxed text-[#252C2C]">
                    <p className="font-medium mb-1">Full address pending confirmation</p>
                    <p className="text-[#565F5F]">{location.addressPendingNote}</p>
                  </div>
                ) : (
                  <address className="not-italic text-sm sm:text-[15px] leading-[1.65] text-[#252C2C] space-y-0.5">
                    {location.addressLines?.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                )}
              </div>

              <div className="pt-5 border-t border-[#ECEAE2]">
                <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-[#565F5F] mb-3">
                  Branch Support Lines
                </h2>
                <ul className="space-y-2.5 tabular-nums">
                  {location.phones.map((phone) => (
                    <li key={`${location.id}-${phone.e164}`}>
                      <a
                        href={buildTelHref(phone.e164)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54]"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{phone.display}</span>
                        {phone.label && (
                          <span className="text-xs font-normal text-[#565F5F]">
                            · {phone.label}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 bg-white border border-[#DCDAD0] rounded-lg p-7 sm:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252C2C] mb-4">
              Operating Hours
            </h2>
            <WorkingHours showNote />
          </div>

          <div className="lg:col-span-6 bg-[#ECEAE2]/75 border border-[#DCDAD0] rounded-lg p-7 sm:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#2C5E54] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#252C2C]">
                  {location.addressPending ? 'Map Integration Pending' : 'Directions & Landmark'}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#565F5F]">
                  {location.mapEmbedNote}
                </p>
                {location.landmark && (
                  <p className="mt-3 text-sm font-medium text-[#252C2C]">
                    Landmark: {location.landmark}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-4">
                  {location.directionsUrl ? (
                    <a
                      href={location.directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47] underline underline-offset-4 decoration-[#74B7A9]"
                    >
                      <span>View route in Google Maps</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={buildTelHref(location.phones[0].e164)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47] underline underline-offset-4 decoration-[#74B7A9] tabular-nums"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call {location.phones[0].display} for directions</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {otherBranch && (
          <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-[#DCDAD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#565F5F]">
              Looking for our other branch?
            </p>
            <Link
              to={otherBranch.route}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54]"
            >
              <span>Visit {otherBranch.name}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      <ContactCTA
        branchId={location.id}
        title={`Plan Your Visit to ${location.shortName}`}
        description={`Send an enquiry for ${location.name} and our reception desk will call you back to confirm timing and specialist availability.`}
      />
    </>
  );
}
