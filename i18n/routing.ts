import { hasLocale } from 'next-intl';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es'],
  defaultLocale: 'en',
  // English lives at "/", Spanish at "/es/…"
  localePrefix: 'as-needed',
});

export type AppLocale = (typeof routing.locales)[number];

/** Narrows a route's locale param to a supported locale (falls back to the default). */
export function asLocale(value: string): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}
