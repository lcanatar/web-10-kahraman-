import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import type { Photo } from '@/constants/photos';

type Props = {
  photo: Photo;
  /** Tailwind aspect-* sınıfı, ör. 'aspect-[4/5]'. */
  aspect?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * Fotoğrafı gösterir; henüz yüklenmemişse (src === null) aynı ölçüde
 * tasarımlı bir yer tutucu çizer, böylece düzen fotoğraflar gelmeden de doğru durur.
 */
export function PhotoFrame({
  photo,
  aspect = 'aspect-[4/5]',
  sizes,
  className = '',
  priority = false,
}: Props) {
  const shell = `relative ${aspect} w-full overflow-hidden rounded-3xl ${className}`;

  if (!photo.src) {
    return (
      <div
        className={`${shell} flex flex-col items-center justify-center gap-3 border border-dashed border-primary-navy/20 bg-neutral-100`}
      >
        <ImageIcon className="h-8 w-8 text-primary-navy/25" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium uppercase tracking-wider text-primary-navy/40">
          {photo.hint}
        </span>
      </div>
    );
  }

  return (
    <div className={`${shell} bg-neutral-200`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
