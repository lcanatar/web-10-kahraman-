import { Button } from '@/components/ui/Button';
import { PhotoFrame } from '@/components/ui/PhotoFrame';
import { PORTRAIT } from '@/constants/photos';
import { SITE } from '@/constants/site';

export function HeroSection() {
  return (
    <section id="top" className="container mx-auto px-6 py-12 md:py-20 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="order-2 md:order-1">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-blue">
            {SITE.monogram}
          </span>
          <h1 className="mt-4 text-5xl leading-[1.05] tracking-tight text-primary-navy md:text-6xl xl:text-7xl">
            <span className="font-extrabold">Murat Nedim</span>{' '}
            <span className="font-medium">Kahraman</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-navy/70 md:text-lg">
            {SITE.tagline} Hayatı, sporu ve insan ilişkilerini bir bütün olarak gören bir
            yaşam anlayışı.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#hakkinda" variant="filled">
              Biyografiyi Oku
            </Button>
            <Button href="#galeri" variant="outline">
              Galeri
            </Button>
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <PhotoFrame
            photo={PORTRAIT}
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="mx-auto max-w-sm shadow-xl md:max-w-md"
            priority
          />
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center justify-center rounded-2xl bg-primary-blue px-6 py-4 text-white shadow-lg md:-bottom-8 md:left-auto md:right-2 md:translate-x-0">
            <span className="text-2xl font-extrabold leading-none md:text-3xl">
              {SITE.birthPlace}
            </span>
            <span className="mt-1 text-center text-xs font-medium leading-tight md:text-sm">
              doğumlu
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
