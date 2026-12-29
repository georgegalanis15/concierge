import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent } from '@/content';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ButtonLink';
import { PageHeader } from '@/components/sections/PageHeader';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

/** Sets words wrapped in *asterisks* in italics (used for the Greek terms in "Why METRON"). */
function withItalics(text: string) {
  return text.split(/\*(.+?)\*/).map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.about' });
  return pageMetadata({ locale, path: '/about', title: t('title'), description: t('description') });
}

export default async function AboutPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });
  const { company, team } = getContent(locale);

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />

      <section aria-labelledby="philosophy-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="philosophy-title" eyebrow={t('philosophyEyebrow')} title={t('philosophyTitle')} />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted lg:col-span-8">
            {company.philosophy.map((p, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-2xl leading-snug text-navy-900 sm:text-3xl' : undefined}>
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="name-title" className="border-t border-navy-900/10 bg-ivory-50 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="name-title" eyebrow={t('nameEyebrow')} title={t('nameTitle')} />
          </div>
          <div className="lg:col-span-8">
            <div className="border-l border-bronze-500/70 pl-6 sm:pl-8">
              <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 font-serif text-navy-900">
                <span className="text-5xl tracking-[0.1em] sm:text-6xl">{site.shortName}</span>
                <span lang="el" className="text-3xl text-bronze-700 italic">
                  {company.nameMeaning.greek}
                </span>
              </p>
              <p className="mt-3 text-sm tracking-wide text-muted">{company.nameMeaning.gloss}</p>
            </div>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted">
              {company.nameMeaning.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'font-serif text-2xl leading-snug text-navy-900 sm:text-3xl' : undefined}>
                  {withItalics(p)}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="on-dark texture-grain bg-navy-900 py-20 text-ivory-50 sm:py-28">
        <Container>
          <SectionHeading id="values-title" eyebrow={t('valuesEyebrow')} title={t('valuesTitle')} />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {company.values.map((v, i) => (
              <li key={v.title} className="reveal border-t border-bronze-400/50 pt-8">
                <span aria-hidden="true" className="font-serif text-lg text-bronze-400">
                  {['I', 'II', 'III', 'IV', 'V'][i]}
                </span>
                <h3 className="mt-3 text-3xl">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-ivory-100/75">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="team-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="team-title" eyebrow={t('teamEyebrow')} title={t('teamTitle')} intro={t('teamNote')} />
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {team.map((m, i) => (
              <li key={i} className="reveal border border-dashed border-navy-900/25 bg-ivory-50 p-8">
                {m.photo ? (
                  <Image
                    src={m.photo}
                    alt={m.name}
                    width={160}
                    height={160}
                    className="size-24 rounded-full object-cover grayscale-[20%]"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex size-24 items-center justify-center rounded-full border border-bronze-500/60 bg-ivory-200 font-serif text-3xl text-bronze-700"
                  >
                    {m.initials}
                  </div>
                )}
                <h3 className="mt-6 text-2xl">{m.name}</h3>
                <p className="mt-1 text-sm font-medium tracking-wide text-bronze-700">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{m.bio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="partners-title" className="border-t border-navy-900/10 bg-ivory-50 py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading id="partners-title" eyebrow={t('partnersEyebrow')} title={t('partnersTitle')} intro={t('partnersBody')} />
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ArrowLink href="/partners">{t('partnersLink')}</ArrowLink>
          </div>
        </Container>
      </section>

      <ConsultationCTA locale={locale} />
    </>
  );
}
