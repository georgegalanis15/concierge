import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getServices } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/sections/PageHeader';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.services' });
  return pageMetadata({ locale, path: '/services', title: t('title'), description: t('description') });
}

export default async function ServicesPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'servicesPage' });
  const common = await getTranslations({ locale, namespace: 'common' });
  const services = getServices(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="py-20 sm:py-24">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="reveal">
                <ServiceCard service={s} cta={common('learnMore')} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ConsultationCTA locale={locale} />
    </>
  );
}
