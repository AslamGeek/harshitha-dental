import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ContactCTAProps {
  title?: string;
  description?: string;
  branchId?: 'proddatur' | 'yerraguntla';
  treatmentName?: string;
}

export function ContactCTA({
  title = 'It’s Time to Take Care of Your Smile.',
  description = 'Request a consultation at our Proddatur or Yerraguntla branch. Our desk will call you to confirm specialist availability and your preferred session.',
  branchId,
  treatmentName,
}: ContactCTAProps) {
  const params = new URLSearchParams();
  if (branchId) params.set('branch', branchId);
  if (treatmentName) params.set('treatment', treatmentName);
  const query = params.toString();
  const appointmentHref = query
    ? `/contact?${query}#request-appointment`
    : '/contact#request-appointment';

  return (
    <section className="py-16 md:py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#123F47] text-white rounded-xl px-7 py-12 sm:px-12 sm:py-16 md:flex items-end justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#A9D5CB] mb-3">
              Appointment Enquiry
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] leading-[1.15]">
              {title}
            </h2>
            <p className="mt-4 text-[15px] md:text-base leading-[1.65] text-white/80">
              {description}
            </p>
          </div>

          <div className="mt-8 md:mt-0 flex flex-col sm:flex-row gap-3.5 shrink-0">
            <Link
              to={appointmentHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#123F47] bg-white hover:bg-[#F6F8F9] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/locations"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white border border-white/30 hover:border-white hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
            >
              Contact Our Clinic
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
