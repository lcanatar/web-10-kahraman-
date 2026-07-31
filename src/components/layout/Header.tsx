import { Logo } from '@/components/ui/Logo';
import { NAV_ITEMS, SITE } from '@/constants/site';
import { HeaderMobile } from './HeaderMobile';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-6 md:h-20">
        <a href="#top" className="flex shrink-0 items-center" aria-label={SITE.fullName}>
          <Logo />
        </a>

        <nav className="hidden lg:block" aria-label="Ana menü">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm font-medium text-primary-navy/70 transition-colors hover:text-primary-blue"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <HeaderMobile className="lg:hidden" />
      </div>
    </header>
  );
}
