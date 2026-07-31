import { SectionHeading } from '@/components/ui/SectionHeading';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { ABOUT_PHOTO } from '@/constants/photos';
import { BIO_PARAGRAPHS, STATS } from '@/constants/content';

export function AboutSection() {
  return (
    <section id="hakkinda" className="container mx-auto px-6 pt-16 md:pt-24 md:pb-8">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading eyebrow="Hakkında" title="Biyografi" align="left" />
          <div className="mt-6 space-y-5">
            {BIO_PARAGRAPHS.map((text, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-primary-navy/70 md:text-lg"
              >
                {text}
              </p>
            ))}
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <dt className="text-xl font-extrabold leading-tight text-primary-navy md:text-2xl">
                  {value}
                </dt>
                <dd className="mt-2 text-xs font-medium uppercase tracking-wide text-primary-navy/60 md:text-sm">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative md:sticky md:top-28">
          <PhotoFrame
            photo={ABOUT_PHOTO}
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
