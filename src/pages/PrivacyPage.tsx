import { CLINIC_CONFIG } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';

export function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy – Harshitha Dental Clinic"
        description="Read how appointment enquiry information submitted on the Harshitha Dental Clinic website is handled."
      />

      <section className="pt-10 pb-20 md:pt-14 md:pb-24 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <SectionHeading
            headingLevel="h1"
            kicker="Legal & Privacy"
            title="Privacy Policy"
            description={`Last updated for ${CLINIC_CONFIG.brand.fullLegalName} website redesign.`}
          />

          <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#565F5F]">
            <section>
              <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-2">
                1. Information You Provide
              </h2>
              <p>
                When you submit an appointment enquiry form, we request your name, phone number, preferred clinic branch, reason for visit, preferred date and session, and any optional message you choose to include. Please avoid sharing sensitive medical records or detailed diagnostic documents through general enquiry forms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-2">
                2. How Enquiries Are Used
              </h2>
              <p>
                Enquiry information is used solely to contact you regarding clinic timings, specialist availability, and appointment scheduling at our Proddatur or Yerraguntla branch. Submitting the online form does not constitute an automatically confirmed medical appointment.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-2">
                3. External Links &amp; Directions
              </h2>
              <p>
                Our website links to Google Maps for verified branch directions and telephone links to initiate calls through your device. External services operate under their own privacy terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#252C2C] mb-2">
                4. Medical Information Notice
              </h2>
              <p>
                Treatment guides on this website provide general educational context and are not a substitute for an in-person clinical diagnosis or personalised dental advice from a qualified clinician.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
