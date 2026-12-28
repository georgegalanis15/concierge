import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (
    <Container narrow className="py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 text-5xl">{t('title')}</h1>
      <div className="hairline mx-auto mt-8" aria-hidden="true" />
      <p className="mt-8 text-lg text-muted">{t('body')}</p>
      <ButtonLink href="/" className="mt-10">
        {t('home')}
      </ButtonLink>
    </Container>
  );
}
