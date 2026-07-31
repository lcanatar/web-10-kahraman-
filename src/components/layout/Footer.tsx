import { Logo } from '@/components/ui/Logo';
import { NAV_ITEMS, SITE } from '@/constants/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-navy text-white">
      <div className="container mx-auto px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              {SITE.tagline} Yaşam; sürekli gelişmek, öğrenmek, üretmek ve güzel izler
              bırakmaktır.
            </p>
          </div>

          <div className="md:justify-self-end">
            <h2 className="text-base font-bold uppercase tracking-wider">Sayfa İçi</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/60">
          © {year} {SITE.fullName}. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
