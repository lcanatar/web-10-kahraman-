import { SITE } from '@/constants/site';

type Props = {
  /** 'dark' = koyu zemin (footer) üzerinde beyaz metin. */
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * Logo: MNK monogramı + isim-soyisim wordmark'ı.
 * Renkleri currentColor yerine açık tonlarla verir ki koyu zeminde de okunsun.
 */
export function Logo({ tone = 'light', className = '' }: Props) {
  const isDark = tone === 'dark';

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold tracking-tight md:h-11 md:w-11 md:text-sm ${
          isDark ? 'bg-white text-primary-navy' : 'bg-primary-navy text-white'
        }`}
      >
        {SITE.monogram}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[13px] font-bold uppercase tracking-[0.18em] md:text-sm ${
            isDark ? 'text-white' : 'text-primary-navy'
          }`}
        >
          Murat Nedim
        </span>
        <span
          className={`mt-1 text-[13px] font-light uppercase tracking-[0.18em] md:text-sm ${
            isDark ? 'text-white/70' : 'text-primary-navy/60'
          }`}
        >
          Kahraman
        </span>
      </span>
    </span>
  );
}
