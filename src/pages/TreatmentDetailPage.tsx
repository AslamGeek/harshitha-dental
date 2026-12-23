import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CLINIC_CONFIG,
  getSpecialistsForTreatment,
  getTreatmentBySlug,
} from '../config/clinic';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactCTA } from '../components/ContactCTA';
import { NotFoundPage } from './NotFoundPage';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = slug ? getTreatmentBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState(false);

  if (!treatment) {
    return <NotFoundPage />;
  }

  const specialists = getSpecialistsForTreatment(treatment);
  const related = CLINIC_CONFIG.treatments
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);

  return (
    <>
      <PageMeta title={treatment.seoTitle} description={treatment.seoDescription} />

      <section className="pt-10 pb-14 md:pt-14 md:pb-20 px-5 sm:px-8 border-b border-[#E6ECEF]">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Treatments', to: '/treatments' },
              { label: treatment.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#176B61] mb-3 tabular-nums">
                {treatment.index}. {treatment.category}
              </p>
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.2rem)] font-semibold tracking-[-0.025em] leading-[1.1] text-[#123F47]">
                {treatment.name}
              </h1>
              <p className="mt-5 text-[15px] md:text-[17px] leading-[1.65] text-[#526266] max-w-xl">
                {treatment.overview}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={`/contact?treatment=${encodeURIComponent(treatment.slug)}#request-appointment`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Enquire for {treatment.shortName}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/doctors"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#123F47] border border-[#E6ECEF] hover:border-[#123F47] rounded-md transition-colors whitespace-nowrap"
                >
                  Meet Our Specialists
                </Link>
              </div>
            </div>

            {treatment.imageUrl && !imgFailed ? (
              <div className="lg:col-span-6 flex flex-col">
                <div className="aspect-[4/3] lg:h-full rounded-xl overflow-hidden bg-[#F6F8F9] border border-[#E6ECEF]">
                  <img
                    src={treatment.imageUrl}
                    srcSet={treatment.imageSrcSet}
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    width={960}
                    height={717}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    alt={treatment.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
                {treatment.imageCaption && (
                  <p className="mt-2.5 text-[11px] text-[#526266]">{treatment.imageCaption}</p>
                )}
              </div>
            ) : (
              <div className="lg:col-span-6 rounded-xl bg-[#123F47] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[280px]">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#A9D5CB]">
                  Treatment Summary
                </p>
                <div>
                  <p className="font-display text-3xl font-semibold tracking-[-0.02em]">
                    {treatment.name}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-md">
                    {treatment.summary}
                  </p>
                </div>
                <p className="text-xs text-white/70">
                  Individual recommendations follow an in-clinic clinical evaluation.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What it addresses & Who may need it */}
      <section className="py-16 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="bg-white border border-[#E6ECEF] rounded-lg p-7 sm:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
              What the Procedure Addresses
            </h2>
            <ul className="mt-5 divide-y divide-[#E8EEF1] text-sm sm:text-[15px] leading-[1.6] text-[#526266]">
              {treatment.addresses.map((point) => (
                <li key={point} className="py-3 first:pt-0 last:pb-0">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E6ECEF] rounded-lg p-7 sm:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
              Who May Need a Consultation
            </h2>
            <ul className="mt-5 divide-y divide-[#E8EEF1] text-sm sm:text-[15px] leading-[1.6] text-[#526266]">
              {treatment.whoMayNeed.map((point) => (
                <li key={point} className="py-3 first:pt-0 last:pb-0">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* General Process */}
      <section className="py-16 md:py-20 px-5 sm:px-8 bg-[#F6F8F9]/70 border-y border-[#E6ECEF]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#122023] mb-10">
            General Treatment Process
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatment.processSteps.map((step, idx) => (
              <li
                key={step.title}
                className="bg-white border border-[#E6ECEF] rounded-lg p-6 flex flex-col"
              >
                <span className="text-xs font-medium text-[#176B61] tabular-nums mb-3">
                  Step 0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#122023]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#526266]">{step.detail}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-xs leading-relaxed text-[#526266] max-w-3xl">
            Clinical information note: The steps above provide general patient education and are non-diagnostic. Treatment suitability, timing, and outcomes vary by individual and are determined only after in-person examination.
          </p>
        </div>
      </section>

      {/* Specialist + FAQs */}
      <section className="py-16 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023] mb-5">
              Relevant Specialist{specialists.length > 1 ? 's' : ''}
            </h2>
            <div className="space-y-4">
              {specialists.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white border border-[#E6ECEF] rounded-lg p-6"
                >
                  <p className="text-xs font-medium text-[#176B61]">{doc.designation}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#122023]">
                    {doc.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526266]">{doc.shortBio}</p>
                  <Link
                    to={`/contact?doctor=${encodeURIComponent(doc.id)}&treatment=${encodeURIComponent(treatment.slug)}#request-appointment`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47] hover:text-[#176B61]"
                  >
                    <span>Request consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023] mb-5">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#E6ECEF] border-t border-b border-[#E6ECEF]">
              {treatment.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left text-[15px] font-medium text-[#122023] hover:text-[#123F47]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#176B61] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-[1.65] text-[#526266]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Treatments */}
      <section className="py-12 px-5 sm:px-8 border-t border-[#E6ECEF]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-xl font-semibold text-[#122023] mb-6">
            Explore Other Treatments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/treatments/${item.slug}`}
                className="p-5 bg-white border border-[#E6ECEF] rounded-lg hover:border-[#74B7A9] transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#176B61] tabular-nums mb-1">{item.index}. {item.category}</p>
                  <p className="font-display text-lg font-semibold text-[#122023]">{item.name}</p>
                  <p className="mt-2 text-sm text-[#526266] leading-relaxed">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47]">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA treatmentName={treatment.name} />
    </>
  );
}
