import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getService, getServices, serviceSlugs } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { serviceJsonLd } from '@/lib/jsonld';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/JsonLd';
import { PageHeader } from '@/components/sections/PageHeader';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const service = getService(locale, slug);
  if (!service) return {};
  return pageMetadata({ locale, path: `/services/${slug}`, title: service.title, description: service.metaDescription });
}

/** Heading on the left, content on the right (stacked on mobile). */
function DetailRow({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="reveal grid gap-6 border-t border-navy-900/10 py-14 lg:grid-cols-12 lg:gap-12">
      <h2 id={id} className="text-3xl lg:col-span-4">
        {title}
      </h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export default async function ServicePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  setRequestLocale(locale);
  const service = getService(locale, slug);
  if (!service) notFound();

  const t = await getTranslations({ locale, namespace: 'service' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const common = await getTranslations({ locale, namespace: 'common' });
  const related = getServices(locale).filter((s) => service.related.includes(s.slug));

  const breadcrumb = (
    <nav aria-label={t('breadcrumb')} className="mb-10 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-navy-900">
            {nav('home')}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/services" className="hover:text-navy-900">
            {nav('services')}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-navy-900">
          {service.title}
        </li>
      </ol>
    </nav>
  );

  return (
    <>
      <JsonLd data={serviceJsonLd(locale, service)} />
      <PageHeader top={breadcrumb} eyebrow={t('eyebrow')} title={service.title} intro={service.summary} />

      <Container className="py-10 sm:py-14">
        <DetailRow id="what-it-is" title={t('whatItIs')}>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {service.whatItIs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </DetailRow>

        <DetailRow id="who-its-for" title={t('whoItsFor')}>
          <ul className="space-y-4">
            {service.whoItsFor.map((w) => (
              <li key={w} className="flex gap-4 text-lg leading-relaxed text-navy-900">
                <span aria-hidden="true" className="mt-3.5 h-px w-6 shrink-0 bg-bronze-500" />
                {w}
              </li>
            ))}
          </ul>
        </DetailRow>

        <DetailRow id="included" title={t('included')}>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-navy-900">
                <Icon name="check" className="mt-1 size-5 text-bronze-700" strokeWidth={1.5} />
                {item}
              </li>
            ))}
          </ul>
        </DetailRow>

        <DetailRow id="how-it-works" title={t('howItWorks')}>
          <ol className="grid gap-px overflow-hidden border border-navy-900/10 bg-navy-900/10 sm:grid-cols-3">
            {service.howItWorks.map((step, i) => (
              <li key={step.title} className="bg-ivory-100 p-7">
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-bronze-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="sr-only">{common('step', { number: i + 1 })}: </span>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </DetailRow>
      </Container>

      <section aria-labelledby="related-title" className="border-y border-navy-900/10 bg-ivory-50 py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 id="related-title" className="text-4xl">
              {t('related')}
            </h2>
            <Link href="/services" className="text-sm font-medium underline decoration-bronze-500/60 underline-offset-[6px] hover:decoration-navy-900">
              {t('allServices')}
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} cta={common('learnMore')} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ConsultationCTA locale={locale} />
    </>
  );
}
