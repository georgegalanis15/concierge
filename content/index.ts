import type { LocaleContent, Service, ServiceSlug } from './types';
import { servicesBase } from './services';
import { en } from './en';
import { es } from './es';

const byLocale: Record<string, LocaleContent> = { en, es };

export function getContent(locale: string): LocaleContent {
  return byLocale[locale] ?? en;
}

export function getServices(locale: string): Service[] {
  const { services } = getContent(locale);
  return servicesBase.map((base) => ({ ...base, ...services[base.slug] }));
}

export function getService(locale: string, slug: string): Service | undefined {
  return getServices(locale).find((s) => s.slug === slug);
}

export function getServiceTitle(locale: string, slug: ServiceSlug): string {
  return getContent(locale).services[slug].title;
}

export { site } from './site';
export { serviceSlugs } from './types';
export type * from './types';
