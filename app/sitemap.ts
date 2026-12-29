import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { serviceSlugs } from '@/content/types';
import { absoluteUrl } from '@/lib/seo';

const staticPaths = [
  '/',
  '/services',
  '/about',
  '/how-it-works',
  '/engagement-options',
  '/partners',
  '/faq',
  '/contact',
  '/legal/privacy',
  '/legal/terms',
  '/legal/disclosures',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...serviceSlugs.map((s) => `/services/${s}`)];
  const lastModified = new Date();

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : path.startsWith('/legal') ? 0.3 : 0.7,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, path)])),
      },
    })),
  );
}
