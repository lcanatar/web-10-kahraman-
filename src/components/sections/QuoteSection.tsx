import { Quote as QuoteIcon } from 'lucide-react';
import { QUOTE } from '@/constants/content';
import { SITE } from '@/constants/site';

export function QuoteSection() {
  return (
    <section className="bg-primary-navy text-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white">
            <QuoteIcon className="h-7 w-7" aria-hidden="true" />
          </div>
          <blockquote className="mt-8">
            <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl lg:text-4xl">
              “{QUOTE.text}”
            </p>
          </blockquote>
          <div
            aria-hidden="true"
            className="mx-auto mt-8 h-1 w-16 rounded-full bg-white/40"
          />
          <p className="mt-8 text-base leading-relaxed text-white/70 md:text-lg">
            {QUOTE.closing}
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
            {SITE.monogram}
          </p>
        </div>
      </div>
    </section>
  );
}
