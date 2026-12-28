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
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 44, letterSpacing: '-0.01em' }}>{site.shortName}</div>
          <div style={{ fontSize: 18, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c4a57a', marginTop: 8 }}>
            Private Services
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
