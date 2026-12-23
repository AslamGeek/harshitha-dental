import { CLINIC_CONFIG } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { LocationCard } from '../components/LocationCard';
import { WorkingHours } from '../components/WorkingHours';
import { ContactCTA } from '../components/ContactCTA';

export function LocationsPage() {
  return (
    <>
      <PageMeta
        title="Clinic Locations – Proddatur & Yerraguntla | Harshitha Dental"
        description="Find contact numbers, verified Proddatur address, Yerraguntla branch details, and working hours for Harshitha Dental Clinic."
      />

      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Locations' }]} />
          <SectionHeading
            headingLevel="h1"
            kicker="Our Branches"
            title="Proddatur & Yerraguntla Locations"
            description="Choose the branch closest to you for direct support numbers, clinic directions, and appointment enquiries."
          />
        </div>
      </section>

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {CLINIC_CONFIG.locations.map((loc) => (
              <LocationCard key={loc.id} location={loc} />
            ))}
          </div>

          <div className="mt-12 bg-white border border-[#DCDAD0] rounded-lg p-7 sm:p-10 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252C2C] mb-4">
              Shared Working Hours
            </h2>
            <WorkingHours showNote />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
