import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ArchOrnament } from '@/components/ui/Ornament';
import type { AppLocale } from '@/i18n/routing';

export async function Hero({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'home.hero' });
  return (
    <section aria-labelledby="hero-title" className="on-dark texture-grain relative isolate overflow-hidden bg-navy-900 text-ivory-50">
      <ArchOrnament className="absolute -right-24 bottom-0 -z-10 h-[85%] w-auto text-bronze-500/25 sm:right-0 lg:right-[4%]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(196,165,122,0.14),transparent_55%)]"
      />
      <Container className="py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <p className="eyebrow fade-in">{t('eyebrow')}</p>
          <h1 id="hero-title" className="fade-in mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {t('title')}
          </h1>
          <div className="hairline fade-in-delay mt-8" aria-hidden="true" />
          <p className="fade-in-delay mt-8 max-w-2xl text-lg leading-relaxed text-ivory-100/80 sm:text-xl">{t('subtitle')}</p>
          <div className="fade-in-delay mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact" variant="light" arrow>
              {t('primary')}
            </ButtonLink>
            <ButtonLink href="/services" variant="outlineLight">
              {t('secondary')}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
