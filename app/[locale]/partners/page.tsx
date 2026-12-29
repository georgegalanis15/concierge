import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/sections/PageHeader';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.partners' });
  return pageMetadata({ locale, path: '/partners', title: t('title'), description: t('description') });
}

export default async function PartnersPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'partners' });
  const service = await getTranslations({ locale, namespace: 'service' });
  const { partners } = getContent(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section aria-labelledby="groups-title" className="py-20 sm:py-24">
        <Container>
          <h2 id="groups-title" className="sr-only">
            {t('groupsTitle')}
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {partners.groups.map((g) => (
              <article
                key={g.id}
                aria-labelledby={`group-${g.id}`}
                className="reveal flex flex-col border border-navy-900/15 bg-ivory-50 p-8 sm:p-10"
              >
                <h3 id={`group-${g.id}`} className="text-3xl sm:text-4xl">
                  {g.title}
                </h3>
                <p className="mt-4 font-serif text-xl leading-snug text-navy-900 italic">{g.challenge}</p>
                <div className="hairline mt-6" aria-hidden="true" />
                <p className="mt-6 leading-relaxed text-muted">{g.help}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {g.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-navy-900">
                      <Icon name="check" className="mt-1 size-4 text-bronze-700" strokeWidth={1.75} />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-navy-900/10 pt-6">
                  <p className="eyebrow">{service('related')}</p>
                  <ServiceLinks locale={locale} slugs={g.services} className="mt-4" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="on-dark texture-grain bg-navy-900 py-20 text-ivory-50 sm:py-28">
        <Container>
          <SectionHeading id="principles-title" eyebrow={t('principlesEyebrow')} title={t('principlesTitle')} />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {partners.principles.map((p) => (
              <li key={p.title} className="reveal border-t border-bronze-400/50 pt-6">
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory-100/75">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ConsultationCTA locale={locale} namespace="partners.cta" />
    </>
  );
}
