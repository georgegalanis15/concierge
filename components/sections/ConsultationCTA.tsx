import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ArchOrnament } from '@/components/ui/Ornament';
import type { AppLocale } from '@/i18n/routing';

/** Closing call to action. `namespace` picks the wording: the default client version, or the For Professionals one. */
export async function ConsultationCTA({ locale, namespace = 'cta' }: { locale: AppLocale; namespace?: 'cta' | 'partners.cta' }) {
  const t = await getTranslations({ locale, namespace });
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="on-dark texture-grain reveal relative isolate overflow-hidden bg-navy-800 px-8 py-16 text-ivory-50 sm:px-16 sm:py-20">
          <ArchOrnament className="absolute -right-10 -bottom-24 -z-10 h-[130%] w-auto text-bronze-500/20" />
          <div className="max-w-2xl">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h2 id="cta-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              {t('title')}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ivory-100/80">{t('body')}</p>
            <ButtonLink href="/contact" variant="light" arrow className="mt-10">
              {t('button')}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
