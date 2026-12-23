interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  invert?: boolean;
  headingLevel?: 'h1' | 'h2';
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  invert = false,
  headingLevel = 'h2',
}: SectionHeadingProps) {
  const HeadingTag = headingLevel;
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {kicker && (
        <p
          className={`text-xs font-medium tracking-[0.08em] uppercase mb-3 ${
            invert ? 'text-[#A9D5CB]' : 'text-[#176B61]'
          }`}
        >
          {kicker}
        </p>
      )}
      <HeadingTag
        className={`font-display font-semibold tracking-[-0.02em] leading-[1.15] ${
          headingLevel === 'h1'
            ? 'text-[clamp(2.15rem,4vw,3.5rem)]'
            : 'text-[clamp(1.75rem,3vw,2.5rem)]'
        } ${invert ? 'text-white' : 'text-[#122023]'}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={`mt-4 text-[15px] md:text-base leading-[1.65] ${
            invert ? 'text-white/80' : 'text-[#526266]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
