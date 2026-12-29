import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getContent, getServices } from '@/content';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ButtonLink';
import { Accordion } from '@/components/ui/Accordion';
import { Hero } from '@/components/sections/Hero';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ServiceLinks } from '@/components/sections/ServiceLinks';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { TrustPoints } from '@/components/sections/TrustPoints';
import { Testimonials } from '@/components/sections/Testimonials';
import { ConsultationCTA } from '@/components/sections/ConsultationCTA';
import { asLocale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta.home' });
  return pageMetadata({ locale, path: '/', title: `${site.name} — ${t('title')}`, description: t('description'), absoluteTitle: true });
}

export default async function HomePage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'home' });
  const common = await getTranslations({ locale, namespace: 'common' });
  const { company, faqs, process, testimonials } = getContent(locale);
  const services = getServices(locale);
  const featuredFaqs = faqs.flatMap((g) => g.items).filter((i) => i.featured).slice(0, 4);

  return (
    <>
      <Hero locale={locale} />

      {/* Who we serve */}
      <section aria-labelledby="who-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="who-title" eyebrow={t('whoWeServe.eyebrow')} title={t('whoWeServe.title')} intro={t('whoWeServe.intro')} />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {company.audiences.map((a) => (
              <li key={a.title} className="reveal flex flex-col border-t border-bronze-500/60 pt-6">
                <h3 className="text-2xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.body}</p>
                <ServiceLinks locale={locale} slugs={a.services} className="mt-6" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Service highlights */}
      <section aria-labelledby="services-title" className="border-y border-navy-900/10 bg-ivory-50 py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading id="services-title" eyebrow={t('services.eyebrow')} title={t('services.title')} intro={t('services.intro')} />
            <ArrowLink href="/services" className="shrink-0">
              {common('viewAllServices')}
            </ArrowLink>
          </div>
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug} className="reveal">
                <ServiceCard service={s} cta={common('learnMore')} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="process-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="process-title" eyebrow={t('process.eyebrow')} title={t('process.title')} intro={t('process.intro')} />
          <div className="mt-14">
            <ProcessSteps steps={process} stepLabel={(n) => common('step', { number: n })} />
          </div>
          <ArrowLink href="/how-it-works" className="mt-10">
            {common('seeHowItWorks')}
          </ArrowLink>
        </Container>
      </section>

      {/* Trust & confidentiality */}
      <section aria-labelledby="trust-title" className="on-dark texture-grain bg-navy-900 py-20 text-ivory-50 sm:py-28">
        <Container>
          <SectionHeading id="trust-title" eyebrow={t('trust.eyebrow')} title={t('trust.title')} intro={t('trust.intro')} />
          <TrustPoints points={company.trustPoints} credentialsPlaceholder={company.credentialsPlaceholder} />
        </Container>
      </section>

      {/* Testimonials (placeholders) */}
      <section aria-labelledby="testimonials-title" className="bg-ivory-200 py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="testimonials-title"
            eyebrow={t('testimonials.eyebrow')}
            title={t('testimonials.title')}
            intro={t('testimonials.note')}
          />
          <div className="mt-14">
            <Testimonials items={testimonials} />
          </div>
        </Container>
      </section>

      {/* FAQ preview */}
      <section aria-labelledby="faq-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
            <ArrowLink href="/faq" className="mt-8">
              {t('faq.cta')}
            </ArrowLink>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={featuredFaqs} />
          </div>
        </Container>
      </section>

      <ConsultationCTA locale={locale} />
    </>
  );
}
