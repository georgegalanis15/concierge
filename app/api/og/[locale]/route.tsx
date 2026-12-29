import { ImageResponse } from 'next/og';
import { routing } from '@/i18n/routing';
import { site } from '@/content/site';

// Social sharing image (1200×630), generated once per language at build time.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const taglines: Record<string, string> = {
  en: 'Your finances, handled — privately.',
  es: 'Sus finanzas, en buenas manos. Con total privacidad.',
};

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tagline = taglines[locale] ?? taglines.en;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: '#0f1b2d',
          color: '#f7f3ec',
          fontFamily: 'serif',
        }}
      >
        {/* Arch logo lockup: mark, bronze rule, wordmark */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <svg width="62" height="72" viewBox="0 0 48 56">
            <path d="M7 52V24a17 17 0 0 1 34 0v28" fill="none" stroke="#f7f3ec" strokeWidth="2" />
            <path d="M15 52V25a9 9 0 0 1 18 0v27" fill="none" stroke="#f7f3ec" strokeWidth="1.2" opacity="0.55" />
            <path d="M20.9 3h6.2l-1.2 6.8h-3.8z" fill="#c4a57a" />
            <path d="M3 52.5h42" stroke="#f7f3ec" strokeWidth="2" />
          </svg>
          <div style={{ width: 1, height: 72, background: '#c4a57a', margin: '0 26px' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 44, letterSpacing: '-0.01em', lineHeight: 1 }}>{site.shortName}</div>
            <div style={{ fontSize: 16, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c4a57a', marginTop: 10 }}>
              Private Services
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 96, height: 2, background: '#a8844f', marginBottom: 36 }} />
          <div style={{ fontSize: 68, lineHeight: 1.1, maxWidth: 900 }}>{tagline}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
