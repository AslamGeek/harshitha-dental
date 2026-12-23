import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { WorkingHours } from '../components/WorkingHours';
import { ContactCTA } from '../components/ContactCTA';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <PageMeta
        title="About – Harshitha Dental Clinic"
        description="Learn about the patient-focused philosophy, multispeciality dental team, treatments, and clinic locations of Harshitha Dental Clinic."
      />

      <section className="pt-10 pb-14 md:pt-14 md:pb-20 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <SectionHeading
                headingLevel="h1"
                kicker="About the Clinic"
                title="Thoughtful, Multispeciality Dental Care Built Around Clarity"
                description="Harshitha Dental Clinic brings four focused clinicians together across Proddatur and Yerraguntla so patients receive attentive diagnosis, honest options, and coordinated care."
              />
              <p className="mt-5 text-[15px] leading-[1.7] text-[#565F5F] max-w-xl">
                Visiting a dentist should never feel rushed or confusing. Whether you are coming in for a routine cleaning, tooth pain relief, gum evaluation, braces consultation, or long-term tooth replacement, our consultations focus on explaining what we observe in plain language before recommending any procedure.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden bg-[#ECEAE2] border border-[#DCDAD0]">
                {!imgFailed ? (
                  <img
                    src={CLINIC_CONFIG.brand.heroImageUrl}
                    alt={CLINIC_CONFIG.brand.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#123F47] text-white flex items-center justify-center p-10 text-center">
                    <p className="font-display text-2xl font-semibold">Harshitha Dental Clinic</p>
                  </div>
                )}
              </div>
              <p className="mt-2.5 text-[11px] text-[#565F5F]">
                {CLINIC_CONFIG.brand.heroImageNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Care Principles"
                title="How We Approach Every Appointment"
                description="Our clinical decisions stay rooted in patient comfort, realistic expectations, and preventive long-term care."
              />
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DCDAD0] border-t border-b border-[#DCDAD0]">
              {CLINIC_CONFIG.reasonsToChoose.map((reason) => (
                <div key={reason.index} className="py-6">
                  <p className="text-xs font-medium text-[#2C5E54] tabular-nums mb-1.5">
                    Principle {reason.index}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#252C2C]">
                    {reason.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#565F5F]">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-5 sm:px-8 bg-[#ECEAE2]/70 border-y border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#252C2C]">
              Coordinated Team &amp; Available Services
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#565F5F] max-w-2xl">
              Our clinic covers routine preventive visits, restorative procedures, surgical extractions, gum care, dental implants, cosmetic refinements, and orthodontic alignment.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {CLINIC_CONFIG.treatments.map((t) => (
                <Link
                  key={t.slug}
                  to={`/treatments/${t.slug}`}
                  className="py-2 border-b border-[#DCDAD0] flex items-center justify-between text-[#252C2C] hover:text-[#123F47]"
                >
                  <span>{t.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#2C5E54]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DCDAD0] rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-4">
              Clinic Operating Hours
            </h2>
            <WorkingHours showNote />
            <div className="mt-6 pt-5 border-t border-[#ECEAE2] flex flex-wrap gap-4">
              <Link
                to="/doctors"
                className="text-sm font-medium text-[#123F47] underline underline-offset-4 decoration-[#74B7A9]"
              >
                Meet Our Doctors
              </Link>
              <Link
                to="/locations"
                className="text-sm font-medium text-[#123F47] underline underline-offset-4 decoration-[#74B7A9]"
              >
                View Locations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
