'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/constants/site';

export function HeaderMobile({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-primary-navy transition-colors hover:bg-neutral-100"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-full animate-fadeIn border-b border-neutral-200 bg-white shadow-lg"
        >
          <nav className="container mx-auto px-6 py-4" aria-label="Mobil menü">
            <ul className="flex flex-col">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-neutral-100 py-3.5 text-base font-medium text-primary-navy transition-colors last:border-0 hover:text-primary-blue"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
