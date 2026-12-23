import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { TreatmentCard } from '../components/TreatmentCard';
import { DoctorCard } from '../components/DoctorCard';
import { LocationCard } from '../components/LocationCard';
import { ContactCTA } from '../components/ContactCTA';
import { ScrollReveal } from '../components/ScrollReveal';

export function HomePage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const featuredTreatments = CLINIC_CONFIG.treatments.filter((t) => t.featured);

  return (
    <>
      <PageMeta
        title="Harshitha Dental Clinic – Multispeciality Care in Proddatur"
        description="Harshitha Dental Clinic offers specialist dental care in Proddatur and Yerraguntla, including implants, root canals, orthodontics, cosmetic care, and gum treatment."
      />

      {/* 1. Split-Layout Hero */}
      <section className="pt-8 pb-12 md:pt-14 md:pb-16 px-5 sm:px-8 border-b border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#2C5E54] mb-4">
                Proddatur &amp; Yerraguntla · Andhra Pradesh
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-semibold tracking-[-0.025em] leading-[1.08] text-[#123F47] max-w-xl">
                Your Smile Deserves Specialised Care.
              </h1>
              <p className="mt-5 text-base md:text-[17px] leading-[1.65] text-[#565F5F] max-w-lg">
                Complete dental care backed by four focused clinicians, considered treatment planning, and personalised attention for families across Proddatur and Yerraguntla.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/treatments"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#123F47] border border-[#123F47]/25 hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
                >
                  Explore Our Treatments
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden bg-[#ECEAE2] border border-[#DCDAD0]">
                {!heroImgFailed ? (
                  <img
                    src={CLINIC_CONFIG.brand.heroImageUrl}
                    alt={CLINIC_CONFIG.brand.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-10 bg-[#123F47] text-white">
                    <div className="text-center max-w-xs">
                      <p className="font-display text-2xl font-semibold">Harshitha Dental Clinic</p>
                      <p className="mt-2 text-sm text-white/75">
                        Proddatur &amp; Yerraguntla
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-[#565F5F]">
                {CLINIC_CONFIG.brand.heroImageNotice}
              </p>
            </div>
          </div>

          {/* 2. Full-width Trust Indicators Row */}
          <div className="mt-12 pt-8 border-t border-[#DCDAD0] grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#123F47] tabular-nums">
                {CLINIC_CONFIG.doctors.length} Dental Specialists
              </p>
              <p className="mt-1.5 text-sm text-[#565F5F]">
                General surgery, cosmetics, periodontics &amp; implants, and M.D.S. orthodontics.
              </p>
            </div>

            <div className="sm:border-l sm:border-[#DCDAD0] sm:pl-8">
              <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#123F47] tabular-nums">
                {CLINIC_CONFIG.locations.length} Clinic Locations
              </p>
              <p className="mt-1.5 text-sm text-[#565F5F]">
                Serving Proddatur and Yerraguntla with morning, evening, and Sunday morning hours.
              </p>
            </div>

            <div className="sm:border-l sm:border-[#DCDAD0] sm:pl-8">
              <div className="flex items-center gap-2">
                <p className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#123F47] tabular-nums">
                  {CLINIC_CONFIG.rating.score.toFixed(1)} / 5
                </p>
                <Star className="w-5 h-5 text-[#2C5E54] fill-[#74B7A9]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm text-[#565F5F] tabular-nums">
                {CLINIC_CONFIG.rating.reviewCount} {CLINIC_CONFIG.rating.platform} reviews
                {!CLINIC_CONFIG.rating.verifiedForPublication && ' (pending profile verification)'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Treatments Section */}
      <section className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Clinical Services"
              title="Comprehensive Treatments Under One Team"
              description="Explore core dental treatments guided by our specialists—from preventive cleaning and root canal care to dental implants, gum health, and orthodontics."
            />
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54] whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#74B7A9]"
            >
              <span>View all {CLINIC_CONFIG.treatments.length} treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTreatments.map((treatment) => (
                <TreatmentCard key={treatment.slug} treatment={treatment} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Meet Our Specialists */}
      <section className="py-16 md:py-24 px-5 sm:px-8 bg-[#ECEAE2]/70 border-y border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="Our Clinical Team"
              title="Meet Our Four Dental Specialists"
              description="Each clinician focuses on a dedicated area of care so patients receive informed evaluation and coordinated treatment planning."
            />
            <Link
              to="/doctors"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#123F47] border border-[#123F47]/30 hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              View All Doctors
            </Link>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CLINIC_CONFIG.doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} variant="compact" />
              ))}
            </div>
            <p className="mt-5 text-[11px] text-[#565F5F]">
              Monogram placeholders shown until verified studio portraits of each specialist are supplied in central clinic configuration.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Why Choose Harshitha Dental */}
      <section className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Patient-First Philosophy"
                title="Why Patients Choose Harshitha Dental"
                description="Grounded in multispeciality coordination, honest clinical explanations, and convenient access across two local branches."
              />
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54] underline underline-offset-4 decoration-[#74B7A9]"
                >
                  <span>Read more about our approach</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DCDAD0] border-t border-b border-[#DCDAD0]">
              {CLINIC_CONFIG.reasonsToChoose.map((item) => (
                <div key={item.index} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <span className="sm:col-span-1 text-xs font-medium text-[#2C5E54] tabular-nums pt-1">
                    {item.index}.
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#252C2C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-[1.65] text-[#565F5F]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Patient Testimonials (Verified Placeholder — Zero Fabricated Reviews) */}
      <section className="py-16 md:py-20 px-5 sm:px-8 bg-white border-y border-[#DCDAD0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                kicker="Patient Feedback"
                title="Verified Google Reviews"
                description="We publish only genuine patient feedback. No sample quotes, invented names, or unverified testimonials are displayed on this website."
              />
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#F5F4EF] border border-[#DCDAD0] rounded-lg p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#DCDAD0]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-3xl font-semibold text-[#123F47] tabular-nums">
                      {CLINIC_CONFIG.rating.score.toFixed(1)}
                    </span>
                    <span className="text-sm text-[#565F5F]">/ 5.0</span>
                  </div>
                  <p className="text-sm font-medium text-[#252C2C] tabular-nums">
                    {CLINIC_CONFIG.rating.reviewCount} supplied {CLINIC_CONFIG.rating.platform} reviews
                  </p>
                </div>

                <p className="mt-5 text-sm leading-[1.65] text-[#565F5F]">
                  {CLINIC_CONFIG.rating.verificationNote}
                </p>

                <div className="mt-6">
                  {CLINIC_CONFIG.rating.googleProfileUrl ? (
                    <a
                      href={CLINIC_CONFIG.rating.googleProfileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54] underline underline-offset-4"
                    >
                      <span>Read Google Reviews</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#123F47] hover:text-[#2C5E54] underline underline-offset-4 decoration-[#74B7A9]"
                    >
                      <span>Contact our clinic directly for branch details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Locations */}
      <section className="py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <SectionHeading
              kicker="Two Branches"
              title="Visit Us in Proddatur or Yerraguntla"
              description="Both branches follow our standard working hours with dedicated phone lines to help you plan your consultation."
            />
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {CLINIC_CONFIG.locations.map((loc) => (
                <LocationCard key={loc.id} location={loc} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. Final Conversion CTA */}
      <ContactCTA />
    </>
  );
}
