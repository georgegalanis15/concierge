import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { PageHeader } from '@/components/sections/PageHeader';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.faq' });
  return pageMetadata({ locale, path: '/faq', title: t('title'), description: t('description') });
}

export default async function FaqPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'faqPage' });
  const { faqs } = getContent(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-12">
        <nav aria-label={t('eyebrow')} className="lg:col-span-3">
          <ul className="space-y-3 lg:sticky lg:top-28">
            {faqs.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="text-sm text-muted underline-offset-[6px] hover:text-navy-900 hover:underline">
                  {g.topic}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16 lg:col-span-9">
          {faqs.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
              <h2 id={`${g.id}-title`} className="mb-4 text-3xl sm:text-4xl">
                {g.topic}
              </h2>
              <Accordion items={g.items} />
            </section>
          ))}

          <div className="bg-ivory-200 p-10">
            <h2 className="text-3xl">{t('stillTitle')}</h2>
            <p className="mt-3 text-muted">{t('stillBody')}</p>
            <ButtonLink href="/contact" arrow className="mt-8">
              {t('contact')}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
