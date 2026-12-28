import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent, getServices } from '@/content';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/sections/PageHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.contact' });
  return pageMetadata({ locale, path: '/contact', title: t('title'), description: t('description') });
}

export default async function ContactPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });
  const { company } = getContent(locale);
  const services = getServices(locale).map(({ slug, title }) => ({ slug, title }));

  const details = [
    { icon: 'mail' as const, label: t('email'), value: site.email, href: `mailto:${site.email}` },
    { icon: 'phone' as const, label: t('phone'), value: site.phoneDisplay, href: site.phoneHref },
    { icon: 'clock' as const, label: t('hours'), value: company.hours },
    { icon: 'globe' as const, label: t('location'), value: company.location },
  ];

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <Container className="grid gap-16 py-20 sm:py-24 lg:grid-cols-12">
        <section aria-label={t('form.legend')} className="lg:col-span-8">
          <ContactForm services={services} />
        </section>

        <aside aria-labelledby="aside-title" className="lg:col-span-4">
          <div className="border-t border-bronze-500/60 pt-8 lg:sticky lg:top-28">
            <h2 id="aside-title" className="text-2xl">
              {t('asideTitle')}
            </h2>
            <dl className="mt-8 space-y-6">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <Icon name={d.icon} className="mt-0.5 size-5 text-bronze-700" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.18em] text-muted uppercase">{d.label}</dt>
                    <dd className="mt-1 text-navy-900">
                      {d.href ? (
                        <a href={d.href} className="underline decoration-bronze-500/50 underline-offset-4 hover:decoration-navy-900">
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </Container>
    </>
  );
}
