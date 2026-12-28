import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/sections/LegalPage';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const doc = getContent(locale).legal.disclosures;
  return pageMetadata({ locale, path: '/legal/disclosures', title: doc.title, description: doc.description });
}

export default async function DisclosuresPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return <LegalPage locale={locale} doc={getContent(locale).legal.disclosures} />;
}
