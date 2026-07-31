# Murat Nedim Kahraman — Biyografi (one-pager)

Next.js 16 + Tailwind + TypeScript. Tasarım dili Anıl Plas sitesiyle aynı:
navy `#0F1E4D`, blue `#2563EB`, Inter, `rounded-2xl` gölgeli kutucuklar.

## Çalıştırma

Node bu makinede `~/.local/node` altında kurulu; `~/.local/bin` PATH'te olduğu için
yeni bir terminalde doğrudan çalışır.

```bash
npm run dev     # http://localhost:3000
npm run build   # üretim derlemesi
npm run lint
```

## Fotoğraflar

Sayfada 8 fotoğraf yuvası var. Dosya konmadığı sürece yerinde kesikli çerçeveli bir
yer tutucu görünür — düzen bozulmaz.

| Yuva | Dosya yolu | Önerilen oran |
| --- | --- | --- |
| Hero portresi | `public/images/portrait.jpg` | dikey, 4:5 |
| Biyografi görseli | `public/images/about.jpg` | dikey, 4:5 |
| Galeri 1–6 | `public/images/gallery/foto-1.jpg` … `foto-6.jpg` | yatay, 4:3 |

Dosyaları koyduktan sonra [src/constants/photos.ts](src/constants/photos.ts) içindeki
`src: null` alanlarını ilgili yola çevirin. `alt` ve `hint` metinleri de oradadır.

## Yapı

- [src/app/page.tsx](src/app/page.tsx) — bölüm sırası
- [src/constants/content.ts](src/constants/content.ts) — biyografi metni, spor ve değer kutucukları, alıntı
- [src/constants/site.ts](src/constants/site.ts) — isim, monogram, menü
- [src/components/ui/Logo.tsx](src/components/ui/Logo.tsx) — MNK monogramı + isim-soyisim wordmark

## Deploy

Vercel'de framework otomatik algılanır (Next.js). Ek yapılandırma gerekmez.
