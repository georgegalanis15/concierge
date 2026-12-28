import type { Service } from '@/content/types';
import { site } from '@/content/site';
import { absoluteUrl, siteUrl } from './seo';

const orgId = `${siteUrl}/#organization`;

export function organizationJsonLd(locale: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: absoluteUrl(locale, '/'),
    email: site.email,
    description,
    areaServed: { '@type': 'Country', name: 'United States' },
    knowsLanguage: ['en', 'es'],
  };
}

export function serviceJsonLd(locale: string, service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: absoluteUrl(locale, `/services/${service.slug}`),
    inLanguage: locale,
    areaServed: { '@type': 'Country', name: 'United States' },
    provider: { '@type': 'Organization', '@id': orgId, name: site.name, url: siteUrl },
  };
}
