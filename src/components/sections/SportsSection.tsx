import { SectionHeading } from '@/components/ui/SectionHeading';
import { SPORTS } from '@/constants/content';

export function SportsSection() {
  return (
    <section id="spor" className="bg-neutral-50">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <SectionHeading
          eyebrow="Spor"
          title="Beden ve Ruh Dengesi"
          desc="Spor onun için bir uğraş değil, yaşam biçimi. Her dal ayrı bir disiplin, ayrı bir öğreti."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {SPORTS.map(({ key, icon: Icon, title, desc }) => (
            <article
              key={key}
              className="rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-primary-navy">{title}</h3>
              <p className="mt-3 leading-relaxed text-primary-navy/70">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
