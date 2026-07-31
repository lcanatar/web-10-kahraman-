/**
 * Fotoğraf yuvaları. `src` null olduğu sürece sayfada tasarımlı bir yer tutucu
 * gösterilir; dosya geldiğinde public/ altına konur ve buradaki src doldurulur.
 *
 * Toplam 8 yuva: portre + biyografi görseli + 6 galeri karesi.
 */
export type Photo = {
  src: string | null;
  alt: string;
  /** Yer tutucu üzerinde gösterilen kısa etiket. */
  hint: string;
};

export const PORTRAIT: Photo = {
  src: null, // '/images/portrait.jpg'
  alt: 'Murat Nedim Kahraman portresi',
  hint: 'Portre',
};

export const ABOUT_PHOTO: Photo = {
  src: null, // '/images/about.jpg'
  alt: 'Murat Nedim Kahraman',
  hint: 'Biyografi görseli',
};

export const GALLERY: readonly Photo[] = [
  { src: null, alt: 'Murat Nedim Kahraman — yüzme', hint: 'Yüzme' },
  { src: null, alt: 'Murat Nedim Kahraman — aikido', hint: 'Aikido' },
  { src: null, alt: 'Murat Nedim Kahraman — dalgıçlık', hint: 'Dalgıçlık' },
  { src: null, alt: 'Murat Nedim Kahraman — doğa yürüyüşü', hint: 'Yürüyüş' },
  { src: null, alt: 'Murat Nedim Kahraman — takım sporları', hint: 'Takım sporları' },
  { src: null, alt: 'Murat Nedim Kahraman — günlük yaşam', hint: 'Yaşamdan' },
];
