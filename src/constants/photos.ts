/**
 * Fotoğraf yuvaları. `src` null olduğu sürece sayfada tasarımlı bir yer tutucu
 * gösterilir; dosya geldiğinde public/ altına konur ve buradaki src doldurulur.
 *
 * Kaynak kareler telefon fotoğrafı olduğu için siyah kenarlıkları ve ekran
 * arayüzü şeritleri kırpılıp public/images altına yazılmıştır.
 */
export type Photo = {
  src: string | null;
  alt: string;
  /** Yer tutucu üzerinde gösterilen kısa etiket. */
  hint: string;
  /** Galeride tüm satırı kaplayan geniş kare (panorama). */
  wide?: boolean;
};

export const PORTRAIT: Photo = {
  src: '/images/portrait.jpg',
  alt: 'Murat Nedim Kahraman portresi — Boğaz kıyısında gün batımı',
  hint: 'Portre',
};

export const ABOUT_PHOTO: Photo = {
  src: '/images/about.jpg',
  alt: 'Murat Nedim Kahraman — meditasyon duruşunda',
  hint: 'Biyografi görseli',
};

export const GALLERY: readonly Photo[] = [
  {
    src: '/images/gallery/manzara.jpg',
    alt: 'Murat Nedim Kahraman — koy manzarasına karşı, kollar iki yana açık',
    hint: 'Doğa',
    wide: true,
  },
  {
    src: '/images/gallery/kurek.jpg',
    alt: 'Murat Nedim Kahraman — Haliç’te kürek takımıyla',
    hint: 'Takım sporları',
  },
  {
    src: '/images/gallery/maraton.jpg',
    alt: 'Murat Nedim Kahraman — tarihi çarşıda koşu etkinliğinde, göğüs numarası 1018',
    hint: 'Koşu',
  },
  {
    src: '/images/gallery/persembe-pazari.jpg',
    alt: 'Perşembe Pazarı — ticaret hayatının geçtiği sokaklar',
    hint: 'Perşembe Pazarı',
  },
];
