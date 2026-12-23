import { useMemo, useState } from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import type { TreatmentItem } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading';
import { TreatmentCard } from '../components/TreatmentCard';
import { ContactCTA } from '../components/ContactCTA';

type CategoryFilter = 'All' | TreatmentItem['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'All',
  'Surgical & Gum Care',
  'Restorative',
  'Cosmetic',
  'Orthodontics',
  'Preventive',
];

export function TreatmentsPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return CLINIC_CONFIG.treatments;
    return CLINIC_CONFIG.treatments.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <PageMeta
        title="Dental Treatments – Harshitha Dental Clinic"
        description="Explore dental implants, root canal treatment, cosmetic dentistry, braces and orthodontics, gum treatment, cleaning, fillings, whitening, and extractions."
      />

      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-5 sm:px-8 border-b border-[#E6ECEF]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Treatments' }]} />
          <SectionHeading
            headingLevel="h1"
            kicker="Treatment Directory"
            title="Clear, Patient-Friendly Guides to Every Service"
            description="Select any treatment below to understand what it addresses, how the general process works, which specialist guides it, and common questions before your visit."
          />

          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const selected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 border ${
                    selected
                      ? 'bg-[#123F47] text-white border-[#123F47]'
                      : 'bg-white text-[#526266] border-[#E6ECEF] hover:text-[#123F47] hover:border-[#74B7A9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-[#526266] mb-6 tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'treatment' : 'treatments'}
            {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
