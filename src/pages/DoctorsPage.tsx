import { CLINIC_CONFIG } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { DoctorCard } from '../components/DoctorCard';
import { ContactCTA } from '../components/ContactCTA';

export function DoctorsPage() {
  return (
    <>
      <PageMeta
        title="Our Doctors – Harshitha Dental Clinic"
        description="Meet Dr. N. Kiran Kumar Reddy, Dr. C. Nikhila, Dr. S. Benazeer Begum, and Dr. Tejashwani at Harshitha Dental Clinic."
      />

      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Doctors' }]} />
          <SectionHeading
            headingLevel="h1"
            kicker="Clinical Team"
            title="Four Focused Dental Specialists"
            description="Our clinicians work collaboratively across general dental surgery, cosmetic care, periodontics and implantology, and orthodontics. Additional verified academic credentials and portraits can be added directly in clinic configuration."
          />
        </div>
      </section>

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {CLINIC_CONFIG.doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} variant="detailed" />
          ))}
        </div>
      </section>

      <ContactCTA
        title="Not Sure Which Specialist to Consult?"
        description="Tell us briefly about your concern and our front desk will connect you with the right clinician at Proddatur or Yerraguntla."
      />
    </>
  );
}
