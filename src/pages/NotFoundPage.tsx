import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found – Harshitha Dental Clinic"
        description="The requested page could not be found on Harshitha Dental Clinic."
      />
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#176B61] mb-3">
            404 Notice
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#123F47]">
            Page not found
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#526266]">
            The link you opened may have moved. Use the shortcuts below to explore treatments, meet our doctors, or request an appointment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/treatments"
              className="px-5 py-2.5 text-sm font-medium text-[#123F47] border border-[#E6ECEF] hover:border-[#123F47] rounded-md transition-colors"
            >
              Explore Treatments
            </Link>
            <Link
              to="/contact#request-appointment"
              className="px-5 py-2.5 text-sm font-medium text-[#123F47] border border-[#E6ECEF] hover:border-[#123F47] rounded-md transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
