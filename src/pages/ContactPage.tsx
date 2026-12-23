import { Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { buildTelHref } from '../utils/clinicLogic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { AppointmentForm } from '../components/AppointmentForm';
import { WorkingHours } from '../components/WorkingHours';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Book Appointment & Contact – Harshitha Dental Clinic"
        description="Submit an appointment enquiry or call Harshitha Dental Clinic in Proddatur (+91 98494 12200) or Yerraguntla (+91 96527 17597)."
      />

      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <SectionHeading
            headingLevel="h1"
            kicker="Appointments & Support"
            title="Contact Harshitha Dental Clinic"
            description="Send an enquiry below with your preferred branch and session, or call our support desks directly during operating hours."
          />
        </div>
      </section>

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCDAD0] rounded-lg p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-semibold text-[#252C2C]">
                Direct Branch Numbers
              </h2>
              {CLINIC_CONFIG.locations.map((loc) => (
                <div key={loc.id} className="pt-4 first:pt-0 border-t first:border-t-0 border-[#ECEAE2]">
                  <p className="font-display text-base font-semibold text-[#123F47]">
                    {loc.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#565F5F]">
                    {loc.addressPending
                      ? 'Street address pending confirmation — call desk for directions.'
                      : loc.fullAddress}
                  </p>
                  <ul className="mt-3 space-y-2 tabular-nums">
                    {loc.phones.map((phone) => (
                      <li key={`${loc.id}-${phone.e164}`}>
                        <a
                          href={buildTelHref(phone.e164)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54]"
                        >
                          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{phone.display}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#DCDAD0] rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-4">
                Working Hours
              </h2>
              <WorkingHours showNote />
            </div>

            {!CLINIC_CONFIG.whatsapp.enabled && (
              <div className="bg-[#ECEAE2]/70 border border-[#DCDAD0] rounded-lg p-5 text-xs leading-relaxed text-[#565F5F]">
                <p className="font-medium text-[#252C2C] mb-1">WhatsApp Status</p>
                <p>{CLINIC_CONFIG.whatsapp.pendingNote}</p>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
