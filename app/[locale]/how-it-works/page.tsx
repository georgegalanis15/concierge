import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/sections/PageHeader';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.howItWorks' });
  return pageMetadata({ locale, path: '/how-it-works', title: t('title'), description: t('description') });
}

export default async function HowItWorksPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'howItWorks' });
  const common = await getTranslations({ locale, namespace: 'common' });
  const { process } = getContent(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="py-20 sm:py-24">
        <Container>
          <ProcessSteps steps={process} detailed stepLabel={(n) => common('step', { number: n })} />
        </Container>
      </section>
      <ConsultationCTA locale={locale} />
    </>
  );
}
