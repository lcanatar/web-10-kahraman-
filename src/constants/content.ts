import {
  Anchor,
  Flame,
  Footprints,
  Goal,
  Handshake,
  HeartPulse,
  ShieldCheck,
  Swords,
  Target,
  Volleyball,
  WavesLadder,
  type LucideIcon,
} from 'lucide-react';

/** Biyografi metni — 1. paragraf hero altındaki girişte kullanılır. */
export const BIO_PARAGRAPHS: readonly string[] = [
  'İstanbul doğumlu Murat Nedim Kahraman; hayatı, sporu ve insan ilişkilerini bir bütün olarak gören, pozitif yaşam felsefesini kendine rehber edinmiş bir gönül insanıdır.',
  'Yüzmeye olan tutkusu onun için sadece bir spor değil; disiplinin, sabrın ve özgürlüğün simgesidir. Aikido, kick boks, voleybol, basketbol, dalgıçlık, yürüyüş ve birçok spor dalıyla ilgilenerek beden ve ruh dengesini korumayı yaşam biçimi haline getirmiştir.',
  'Perşembe Pazarı kültüründen gelen, ticaret hayatında edindiği tecrübelerle başarıya ulaşan Murat Nedim Kahraman; çalışkanlığı, azmi ve hedeflerine bağlılığıyla tanınır. İş hayatında başarıya ulaşmanın; dürüstlük, disiplin, sağlıklı yaşam ve güçlü bir iradeden geçtiğine inanır.',
  'Dostluklarında bilerek kimseyi incitmeyen, karşısındaki insana değer veren, samimi ve güvenilir yapısıyla çevresinde saygı gören bir kişiliğe sahiptir.',
];

export const STATS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '7+', label: 'Spor Dalı' },
  { value: 'İstanbul', label: 'Doğum Yeri' },
  { value: 'Perşembe Pazarı', label: 'Ticaret Kültürü' },
];

export type SportItem = {
  key: string;
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const SPORTS: readonly SportItem[] = [
  {
    key: 'yuzme',
    icon: WavesLadder,
    title: 'Yüzme',
    desc: 'Onun için sadece bir spor değil; disiplinin, sabrın ve özgürlüğün simgesi. Yaşam boyu süren tutkusu.',
  },
  {
    key: 'aikido',
    icon: Swords,
    title: 'Aikido',
    desc: 'Gücü değil dengeyi öne alan bir sanat. Beden ile ruh arasındaki uyumu kurmanın yolu.',
  },
  {
    key: 'kickboks',
    icon: Flame,
    title: 'Kick Boks',
    desc: 'Dayanıklılık, refleks ve güçlü irade. Kendini sürekli sınamanın ve geliştirmenin alanı.',
  },
  {
    key: 'voleybol',
    icon: Volleyball,
    title: 'Voleybol',
    desc: 'Takım ruhu, iletişim ve ortak hedef. Sahada da hayatta da birlikte kazanmanın karşılığı.',
  },
  {
    key: 'basketbol',
    icon: Goal,
    title: 'Basketbol',
    desc: 'Hız, strateji ve anlık karar verme. Sahadaki tempo, iş hayatındaki refleksi besler.',
  },
  {
    key: 'dalgiclik',
    icon: Anchor,
    title: 'Dalgıçlık',
    desc: 'Sessizliğin ve soğukkanlılığın öğretisi. Derinlerde sabrın ve güvenin sınandığı bir deneyim.',
  },
  {
    key: 'yuruyus',
    icon: Footprints,
    title: 'Yürüyüş',
    desc: 'Her gün sürdürülen en sade disiplin. Düşünmek, dinlenmek ve dengede kalmak için.',
  },
];

export type ValueItem = {
  key: string;
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const VALUES: readonly ValueItem[] = [
  {
    key: 'disiplin',
    icon: ShieldCheck,
    title: 'Disiplin ve Sabır',
    desc: 'Sporda öğrendiği disiplini iş hayatına taşır. Kalıcı sonuçların sabırla kurulduğuna inanır.',
  },
  {
    key: 'durustluk',
    icon: Handshake,
    title: 'Dürüstlük ve Güven',
    desc: 'Bilerek kimseyi incitmeyen, karşısındaki insana değer veren samimi ve güvenilir bir duruş.',
  },
  {
    key: 'azim',
    icon: Target,
    title: 'Azim ve Hedef',
    desc: 'Çalışkanlığı ve hedeflerine bağlılığıyla tanınır. Güçlü irade, başarının ilk şartıdır.',
  },
  {
    key: 'saglik',
    icon: HeartPulse,
    title: 'Sağlıklı Yaşam',
    desc: 'Beden ve ruh dengesini korumak bir tercih değil, sürdürülen bir yaşam biçimidir.',
  },
];

export const QUOTE = {
  text: 'Başarı sadece kazanmak değil; sağlıklı, huzurlu ve anlamlı bir yaşam sürerken hedeflere ulaşabilmektir.',
  closing:
    'Murat Nedim Kahraman için yaşam; sürekli gelişmek, öğrenmek, üretmek ve güzel izler bırakmaktır.',
} as const;
