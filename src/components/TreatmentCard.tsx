import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { TreatmentItem } from '../config/clinic';

interface TreatmentCardProps {
  treatment: TreatmentItem;
}

function EditorialTreatmentMotif({ motif, index }: { motif: TreatmentItem['svgMotif']; index: string }) {
  const categoryLabel =
    motif === 'fillings'
      ? 'Restorative'
      : motif === 'whitening'
      ? 'Aesthetic'
      : motif === 'cleaning'
      ? 'Preventive'
      : 'Surgical';

  return (
    <div className="w-full h-full bg-[#F6F8F9] flex flex-col justify-between p-6 relative overflow-hidden">
      <div className="flex items-center justify-between text-xs text-[#176B61] font-medium tabular-nums">
        <span>Care {index}</span>
        <span className="text-[#526266]">{categoryLabel}</span>
      </div>
      <div className="my-auto flex items-center justify-center py-4" aria-hidden="true">
        {motif === 'fillings' && (
          <svg viewBox="0 0 120 72" className="w-28 h-16 text-[#123F47]" fill="none">
            <rect x="18" y="14" width="84" height="44" rx="22" stroke="currentColor" strokeWidth="1.5" />
            <path d="M36 36 C46 22, 74 22, 84 36 C74 50, 46 50, 36 36 Z" fill="#74B7A9" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
            <line x1="60" y1="14" x2="60" y2="58" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        )}
        {motif === 'whitening' && (
          <svg viewBox="0 0 120 72" className="w-28 h-16 text-[#123F47]" fill="none">
            <rect x="16" y="20" width="16" height="32" rx="4" fill="#E1DED3" stroke="currentColor" strokeWidth="1.2" />
            <rect x="36" y="16" width="16" height="40" rx="4" fill="#EBE9E1" stroke="currentColor" strokeWidth="1.2" />
            <rect x="56" y="13" width="16" height="46" rx="4" fill="#F4F3EE" stroke="currentColor" strokeWidth="1.2" />
            <rect x="76" y="10" width="28" height="52" rx="6" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )}
        {motif === 'cleaning' && (
          <svg viewBox="0 0 120 72" className="w-32 h-16 text-[#123F47]" fill="none">
            <path d="M22 46 Q60 18 98 46" stroke="currentColor" strokeWidth="1.5" />
            <path d="M22 52 Q60 28 98 52" stroke="#176B61" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="40" cy="24" r="6" fill="#74B7A9" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="60" cy="16" r="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="80" cy="24" r="6" fill="#74B7A9" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        )}
        {motif === 'extractions' && (
          <svg viewBox="0 0 120 72" className="w-28 h-16 text-[#123F47]" fill="none">
            <circle cx="60" cy="36" r="24" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="60" cy="36" r="14" stroke="#176B61" strokeWidth="1.2" strokeDasharray="4 4" />
            <line x1="28" y1="36" x2="92" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.45" />
            <line x1="60" y1="4" x2="60" y2="68" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          </svg>
        )}
      </div>
      <div className="h-px w-full bg-[#E6ECEF]" aria-hidden="true" />
    </div>
  );
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col bg-white border border-[#E6ECEF] rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(18,63,71,0.03)] transition-all duration-200 hover:border-[#74B7A9]/75 hover:shadow-[0_14px_32px_rgba(18,63,71,0.08)]">
      <Link
        to={`/treatments/${treatment.slug}`}
        className="block aspect-[4/3] w-full overflow-hidden bg-[#F6F8F9]"
        tabIndex={-1}
        aria-hidden="true"
      >
        {treatment.imageUrl && !imgFailed ? (
          <img
            src={treatment.imageUrl}
            srcSet={treatment.imageSrcSet}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            width={640}
            height={478}
            alt={treatment.imageAlt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <EditorialTreatmentMotif motif={treatment.svgMotif} index={treatment.index} />
        )}
      </Link>

      <div className="flex flex-col flex-1 p-6">
        <p className="text-xs font-medium text-[#176B61] tabular-nums mb-2">
          {treatment.index}. {treatment.category}
        </p>
        <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-[#122023]">
          <Link
            to={`/treatments/${treatment.slug}`}
            className="hover:text-[#123F47] transition-colors"
          >
            {treatment.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-[1.6] text-[#526266] flex-1">
          {treatment.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E8EEF1]">
          <Link
            to={`/treatments/${treatment.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#123F47] hover:text-[#176B61] transition-colors"
          >
            <span>Learn more</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
