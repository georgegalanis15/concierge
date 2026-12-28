import { getTranslations } from 'next-intl/server';
import type { LegalDocument } from '@/content/types';
import { Container } from '@/components/ui/Container';
import { PageHeader } from './PageHeader';
import type { AppLocale } from '@/i18n/routing';

export async function LegalPage({ locale, doc }: { locale: AppLocale; doc: LegalDocument }) {
  const t = await getTranslations({ locale, namespace: 'legal' });
  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={doc.title} intro={doc.description} />
      <Container narrow className="py-16 sm:py-20">
        {/* Always shown: this text is a placeholder until replaced by attorney-approved wording. */}
        <p role="note" className="border border-dashed border-bronze-700 bg-ivory-50 px-5 py-4 text-sm font-medium text-bronze-700">
          {t('draftNotice')}
        </p>
        <p className="mt-8 text-sm text-muted">{doc.lastUpdated}</p>
        <div className="prose-legal mt-4">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
