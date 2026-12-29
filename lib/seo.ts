import type { Metadata } from 'next';
import { site } from '@/content/site';
import { routing } from '@/i18n/routing';

/**
 * Public site URL (no trailing slash), used for canonical URLs, hreflang, Open Graph, sitemap and JSON-LD.
 * 1. NEXT_PUBLIC_SITE_URL, when set.
 * 2. On Vercel, the project's production domain (VERCEL_PROJECT_PRODUCTION_URL, set automatically:
 *    the custom domain once one is added, otherwise the *.vercel.app address).
 * 3. A placeholder, so local builds still work.
 */
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : 'https://www.example.com')
).replace(/\/+$/, '');

/** Path for a locale, honoring the "as-needed" prefix (English has no prefix). */
export function localePath(locale: string, path = '/'): string {
  const clean = path === '/' ? '' : path;
  if (locale === routing.defaultLocale) return clean || '/';
  return `/${locale}${clean}`;
}

export function absoluteUrl(locale: string, path = '/'): string {
  const p = localePath(locale, path);
  return p === '/' ? `${siteUrl}/` : `${siteUrl}${p}`;
}

const ogLocales: Record<string, string> = { en: 'en_US', es: 'es_US' };

interface PageMetaInput {
  locale: string;
  /** Locale-independent path, e.g. "/services" or "/" */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is instead of appending the site name. */
  absoluteTitle?: boolean;
}

export function pageMetadata({ locale, path, title, description, absoluteTitle }: PageMetaInput): Metadata {
  const url = absoluteUrl(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, path);
  languages['x-default'] = absoluteUrl(routing.defaultLocale, path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: ogLocales[locale] ?? 'en_US',
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: `/api/og/${locale}`, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`/api/og/${locale}`],
    },
  };
}
