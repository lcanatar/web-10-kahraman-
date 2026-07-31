type Props = {
  eyebrow: string;
  title: string;
  desc?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
};

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'center',
  tone = 'light',
}: Props) {
  const isDark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span
        className={`text-sm font-semibold uppercase tracking-wider ${
          isDark ? 'text-white/70' : 'text-primary-blue'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl ${
          isDark ? 'text-white' : 'text-primary-navy'
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-16 rounded-full ${centered ? 'mx-auto' : ''} ${
          isDark ? 'bg-white/60' : 'bg-primary-blue'
        }`}
      />
      {desc && (
        <p
          className={`mt-6 text-base leading-relaxed md:text-lg ${
            isDark ? 'text-white/70' : 'text-primary-navy/70'
          }`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}
