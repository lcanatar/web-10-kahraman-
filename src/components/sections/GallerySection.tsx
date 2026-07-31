'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ImageIcon, X } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GALLERY } from '@/constants/photos';

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  /** Yalnızca fotoğrafı yüklenmiş kareler lightbox'ta gezilebilir. */
  const viewable = GALLERY.map((p, i) => (p.src ? i : -1)).filter((i) => i >= 0);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null || viewable.length === 0) return current;
        const at = viewable.indexOf(current);
        const next = (at + delta + viewable.length) % viewable.length;
        return viewable[next];
      });
    },
    [viewable]
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };

    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, step]);

  const active = openIndex === null ? null : GALLERY[openIndex];

  return (
    <section id="galeri" className="bg-neutral-50">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <SectionHeading
          eyebrow="Galeri"
          title="Yaşamdan Kareler"
          desc="Spor, doğa ve dostluk; aynı hayatın birbirini tamamlayan parçaları."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {GALLERY.map((photo, i) => {
            /** Panorama kareler satırın tamamını kaplar, diğerleri dikey durur. */
            const shape = photo.wide
              ? 'aspect-[2/1] lg:col-span-3'
              : 'aspect-[4/5]';

            return photo.src ? (
              <button
                key={i}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`${photo.alt} — büyüt`}
                className={`group relative w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${shape}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    photo.wide
                      ? '(min-width: 1280px) 1152px, 100vw'
                      : '(min-width: 1280px) 384px, (min-width: 1024px) 33vw, 100vw'
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-primary-navy/0 transition-colors duration-300 group-hover:bg-primary-navy/15" />
              </button>
            ) : (
              <div
                key={i}
                className={`flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-primary-navy/20 bg-neutral-100 ${shape}`}
              >
                <ImageIcon className="h-8 w-8 text-primary-navy/25" aria-hidden="true" />
                <span className="px-4 text-center text-xs font-medium uppercase tracking-wider text-primary-navy/40">
                  {photo.hint}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {active?.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setOpenIndex(null)}
          className="fixed inset-0 z-[60] flex animate-fadeIn items-center justify-center bg-primary-navy/95 p-4 md:p-8"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Kapat"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6 md:top-6"
          >
            <X className="h-6 w-6" />
          </button>

          {viewable.length > 1 && (
            <>
              <NavButton side="left" onClick={() => step(-1)} />
              <NavButton side="right" onClick={() => step(1)} />
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-full max-h-[85vh] w-full max-w-5xl"
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

function NavButton({
  side,
  onClick,
}: {
  side: 'left' | 'right';
  onClick: () => void;
}) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === 'left' ? 'Önceki fotoğraf' : 'Sonraki fotoğraf'}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 ${
        side === 'left' ? 'left-4 md:left-6' : 'right-4 md:right-6'
      }`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}
