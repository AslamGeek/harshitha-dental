import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getTreatmentsForDoctor } from '../config/clinic';
import type { DoctorProfileData } from '../config/clinic';

interface DoctorCardProps {
  doctor: DoctorProfileData;
  variant?: 'compact' | 'detailed';
}

export function DoctorCard({ doctor, variant = 'compact' }: DoctorCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const linkedTreatments = getTreatmentsForDoctor(doctor);
  const enquiryHref = `/contact?doctor=${encodeURIComponent(doctor.id)}#request-appointment`;

  if (variant === 'detailed') {
    return (
      <article className="bg-white border border-[#E6ECEF] rounded-xl overflow-hidden shadow-[0_2px_14px_rgba(18,63,71,0.04)] grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div
          className={`md:col-span-4 relative overflow-hidden ${
            doctor.photoUrl && !imgFailed
              ? 'bg-white border-b md:border-b-0 md:border-r border-[#E8EEF1] aspect-[4/5] md:aspect-auto md:min-h-[340px]'
              : 'bg-[#123F47] text-white min-h-[260px] md:min-h-full'
          }`}
        >
          {doctor.photoUrl && !imgFailed ? (
            <img
              src={doctor.photoUrl}
              srcSet={doctor.photoSrcSet}
              sizes="(max-width: 767px) 100vw, 33vw"
              width={560}
              height={747}
              alt={doctor.photoAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full p-8 flex flex-col justify-between bg-[#123F47]">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#A9D5CB]">
                Specialist Profile
              </p>
              <div className="py-6">
                <span className="font-display text-5xl font-semibold tracking-[-0.03em] text-white/95">
                  {doctor.initials}
                </span>
                <p className="mt-3 text-xs leading-relaxed text-white/70 max-w-[200px]">
                  Verified clinician portrait can be added in central clinic configuration.
                </p>
              </div>
              <p className="text-xs text-[#A9D5CB]">{doctor.speciality}</p>
            </div>
          )}
        </div>

        <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#176B61]">
              {doctor.designation}
              {doctor.qualification ? ` · ${doctor.qualification}` : ''}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#122023]">
              {doctor.name}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#526266] max-w-2xl">
              {doctor.shortBio}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E8EEF1] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-[#526266] mb-2.5">
                  Focus Areas
                </h3>
                <ul className="space-y-1.5 text-sm text-[#122023]">
                  {doctor.focusAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-[#526266] mb-2.5">
                  Related Treatments
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {linkedTreatments.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to={`/treatments/${t.slug}`}
                        className="text-[#123F47] hover:text-[#176B61] underline underline-offset-4 decoration-[#E6ECEF] hover:decoration-[#74B7A9] transition-colors"
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-[#E8EEF1] flex flex-wrap items-center gap-4">
            <Link
              to={enquiryHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#123F47] hover:bg-[#0D2F35] rounded-md transition-colors"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-[#E6ECEF] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(18,63,71,0.03)] flex flex-col transition-all duration-200 hover:border-[#74B7A9]/75 hover:shadow-[0_12px_28px_rgba(18,63,71,0.07)]">
      <div
        className={`aspect-[4/5] relative overflow-hidden ${
          doctor.photoUrl && !imgFailed
            ? 'bg-white border-b border-[#E8EEF1]'
            : 'bg-[#123F47]'
        }`}
      >
        {doctor.photoUrl && !imgFailed ? (
          <img
            src={doctor.photoUrl}
            srcSet={doctor.photoSrcSet}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
            width={560}
            height={747}
            alt={doctor.photoAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#123F47] to-[#0D2F35]">
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#A9D5CB]">
              Clinician Profile
            </p>
            <span className="font-display text-5xl font-semibold tracking-[-0.03em] text-white/95">
              {doctor.initials}
            </span>
            <div className="h-px w-10 bg-[#74B7A9]/60" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-xs font-medium text-[#176B61] mb-1.5">{doctor.designation}</p>
        <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#122023] leading-snug">
          {doctor.name}
        </h3>
        <p className="mt-2 text-sm text-[#526266] leading-relaxed flex-1">
          {doctor.speciality}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#E8EEF1]">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47] hover:text-[#176B61] transition-colors"
          >
            <span>View profile</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
