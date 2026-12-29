'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { buttonClasses } from '@/components/ui/ButtonLink';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

const navItems = [
  { href: '/services', key: 'services' },
  { href: '/how-it-works', key: 'howItWorks' },
  { href: '/engagement-options', key: 'engagement' },
  { href: '/about', key: 'about' },
  { href: '/faq', key: 'faq' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  // Close on Escape and return focus to the menu button; lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-900/10 bg-ivory-100/90 backdrop-blur supports-[backdrop-filter]:bg-ivory-100/80">
      {/* Spacing tightens between 1024 and 1280px so the longer Spanish labels fit on one line. */}
      <Container className="flex h-20 items-center justify-between gap-6 lg:gap-4 lg:px-6 xl:gap-6 xl:px-8">
        <Logo onClick={close} />

        <nav aria-label={t('primary')} className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'py-2 text-sm tracking-wide whitespace-nowrap text-navy-900/80 underline-offset-[10px] transition-colors hover:text-navy-900',
                    isActive(item.href) && 'text-navy-900 underline decoration-bronze-500',
                  )}
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <LanguageSwitcher />
          <Link href="/contact" className={buttonClasses('primary', 'py-2.5 whitespace-nowrap lg:px-4 xl:px-6')}>
            {t('book')}
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} className="size-6" strokeWidth={1.5} />
          <span className="sr-only">{open ? t('closeMenu') : t('openMenu')}</span>
        </button>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto border-t border-navy-900/10 bg-ivory-100 lg:hidden"
      >
        <Container className="flex flex-col gap-8 py-8">
          <nav aria-label={t('primary')}>
            <ul className="flex flex-col">
              {[{ href: '/', key: 'home' } as const, ...navItems, { href: '/contact', key: 'contact' } as const].map((item) => (
                <li key={item.href} className="border-b border-navy-900/10">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={(item.href === '/' ? pathname === '/' : isActive(item.href)) ? 'page' : undefined}
                    className="block py-4 font-serif text-2xl text-navy-900 aria-[current=page]:text-bronze-700"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/contact" onClick={close} className={buttonClasses('primary', 'w-full')}>
            {t('book')}
          </Link>
          <LanguageSwitcher onNavigate={close} />
        </Container>
      </div>
    </header>
  );
}
