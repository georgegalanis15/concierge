import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/sections/PageHeader';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.engagement' });
  return pageMetadata({ locale, path: '/engagement-options', title: t('title'), description: t('description') });
}

export default async function EngagementPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'engagement' });
  const { engagement } = getContent(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {engagement.tiers.map((tier) => {
              const dark = tier.id === 'private';
              return (
                <article
                  key={tier.id}
                  aria-labelledby={`tier-${tier.id}`}
                  className={cn(
                    'reveal flex flex-col p-10 sm:p-12',
                    dark ? 'on-dark texture-grain bg-navy-900 text-ivory-50' : 'border border-navy-900/15 bg-ivory-50',
                  )}
                >
                  <h2 id={`tier-${tier.id}`} className="text-5xl">
                    {tier.name}
                  </h2>
                  <p className={cn('mt-4 font-serif text-xl italic', dark ? 'text-ivory-100/85' : 'text-navy-900')}>{tier.tagline}</p>
                  <div className="hairline mt-8" aria-hidden="true" />

                  <h3 className="eyebrow mt-8 font-sans">{t('idealFor')}</h3>
                  <p className={cn('mt-3 leading-relaxed', dark ? 'text-ivory-100/75' : 'text-muted')}>{tier.idealFor}</p>

                  <h3 className="eyebrow mt-8 font-sans">{t('scope')}</h3>
                  <ul className="mt-4 flex-1 space-y-3">
                    {tier.scope.map((s) => (
                      <li key={s} className="flex gap-3 leading-relaxed">
                        <Icon name="check" className={cn('mt-1 size-4', dark ? 'text-bronze-400' : 'text-bronze-700')} strokeWidth={1.75} />
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className={cn('mt-10 border-t pt-8', dark ? 'border-ivory-100/15' : 'border-navy-900/10')}>
                    <p className={cn('font-serif text-2xl', dark ? 'text-bronze-400' : 'text-bronze-700')}>{tier.pricing}</p>
                    <ButtonLink href="/contact" variant={dark ? 'light' : 'primary'} arrow className="mt-6">
                      {t('request')}
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 grid gap-10 border-t border-navy-900/10 pt-12 lg:grid-cols-12">
            <h2 className="text-3xl lg:col-span-4">{t('shared')}</h2>
            <div className="lg:col-span-8">
              <ul className="grid gap-4 sm:grid-cols-2">
                {engagement.shared.map((s) => (
                  <li key={s} className="flex gap-3 text-navy-900">
                    <Icon name="check" className="mt-0.5 size-5 text-bronze-700" strokeWidth={1.5} />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-8 leading-relaxed text-muted">{engagement.note}</p>
            </div>
          </div>
        </Container>
      </section>

      <ConsultationCTA locale={locale} />
    </>
  );
}
