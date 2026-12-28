'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const labels: Record<string, string> = { en: 'English', es: 'Español' };

/** Switches language while staying on the same page. */
export function LanguageSwitcher({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t('language')} className={className}>
      <ul className="flex items-center gap-1 text-xs font-medium tracking-[0.15em]">
        {routing.locales.map((l, i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
            )}
            <Link
              href={pathname}
              locale={l}
              hrefLang={l}
              lang={l}
              onClick={onNavigate}
              aria-current={l === locale ? 'true' : undefined}
              className={cn(
                'rounded-sm px-1.5 py-2 uppercase transition-opacity',
                l === locale ? 'opacity-100 underline decoration-bronze-500 underline-offset-[6px]' : 'opacity-60 hover:opacity-100',
              )}
            >
              <span aria-hidden="true">{l}</span>
              <span className="sr-only">{labels[l]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
