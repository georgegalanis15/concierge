import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getContent, getServices } from '@/content';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { ReviewMarker } from '@/components/ui/ReviewMarker';
import { Logo } from './Logo';
import type { AppLocale } from '@/i18n/routing';

export async function Footer({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const contact = await getTranslations({ locale, namespace: 'contact' });
  const { company } = getContent(locale);
  const services = getServices(locale);
  const year = new Date().getFullYear();

  const firmLinks = [
    { href: '/about', label: nav('about') },
    { href: '/how-it-works', label: nav('howItWorks') },
    { href: '/engagement-options', label: nav('engagement') },
    { href: '/partners', label: nav('partners') },
    { href: '/faq', label: nav('faq') },
    { href: '/contact', label: nav('contact') },
  ];
  const legalLinks = [
    { href: '/legal/privacy', label: nav('privacy') },
    { href: '/legal/terms', label: nav('terms') },
    { href: '/legal/disclosures', label: nav('disclosures') },
  ];

  const linkClass = 'text-sm text-ivory-100/75 transition-colors hover:text-ivory-50';
  const headingClass = 'text-xs font-medium tracking-[0.22em] text-bronze-400 uppercase';

  return (
    <footer className="on-dark texture-grain bg-navy-950 text-ivory-100">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="text-ivory-50" onDark />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory-100/75">{t('tagline')}</p>
            <p className="mt-4 text-sm text-ivory-100/75">{company.location}</p>
          </div>

          <nav aria-label={t('firm')} className="lg:col-span-2">
            <h2 className={headingClass}>{t('firm')}</h2>
            <ul className="mt-5 space-y-3">
              {firmLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('services')} className="lg:col-span-4">
            <h2 className={headingClass}>{t('services')}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className={headingClass}>{t('contact')}</h2>
              <ul className="mt-5 space-y-3 text-sm text-ivory-100/75">
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    <span className="sr-only">{contact('email')}: </span>
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className={linkClass}>
                    <span className="sr-only">{contact('phone')}: </span>
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
            <nav aria-label={t('legal')}>
              <h2 className={headingClass}>{t('legal')}</h2>
              <ul className="mt-5 space-y-3">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-16 border-t border-ivory-100/15 pt-8">
          {/* FOR CLIENT REVIEW: footer disclaimer wording lives in /content/<locale>/company.ts */}
          <p className="max-w-4xl text-xs leading-relaxed text-ivory-100/70">
            <ReviewMarker className="mr-2 align-middle text-bronze-400" />
            {company.disclaimer}
          </p>
          <p className="mt-6 text-xs text-ivory-100/70">
            © {year} {site.name}. {t('rights')}
          </p>
        </div>
      </Container>
    </footer>
  );
}
