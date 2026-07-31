import { SectionHeading } from '@/components/ui/SectionHeading';
import { VALUES } from '@/constants/content';

export function ValuesSection() {
  return (
    <section id="degerler" className="container mx-auto px-6 py-16 md:py-24">
      <SectionHeading
        eyebrow="Değerler"
        title="Yaşam Felsefesi"
        desc="Başarıya giden yolun dürüstlük, disiplin, sağlıklı yaşam ve güçlü bir iradeden geçtiğine inanır."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
        {VALUES.map(({ key, icon: Icon, title, desc }) => (
          <article
            key={key}
            className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
              <Icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-primary-navy">{title}</h3>
            <p className="mt-3 leading-relaxed text-primary-navy/70">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
