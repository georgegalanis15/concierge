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

const TAG = 'Private Services';

/**
 * The site's fonts for the image: Instrument Serif (wordmark, headline) and Inter (tagline).
 * The image renderer can't read the woff2 files next/font uses, so this asks Google Fonts
 * for a TrueType file holding just the characters needed. It runs only during `next build`.
 * If a request fails, the image still builds, in the renderer's default sans-serif.
 */
async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(cssUrl)).text();
    const fontUrl = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!fontUrl) return null;
    const res = await fetch(fontUrl);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tagline = taglines[locale] ?? taglines.en;
  const [serif, sans] = await Promise.all([
    loadGoogleFont('Instrument+Serif', site.shortName + tagline),
    loadGoogleFont('Inter:wght@500', TAG.toUpperCase()),
  ]);
  // Use the custom fonts only if both arrived: supplying any replaces the renderer's default font.
  const fonts =
    serif && sans
      ? [
          { name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'normal' as const },
          { name: 'Inter', data: sans, weight: 500 as const, style: 'normal' as const },
        ]
      : undefined;
  const serifFamily = fonts ? 'Instrument Serif' : undefined;
  const sansFamily = fonts ? 'Inter' : undefined;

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
            <div style={{ fontFamily: serifFamily, fontSize: 46, letterSpacing: '-0.01em', lineHeight: 1 }}>{site.shortName}</div>
            <div style={{ fontFamily: sansFamily, fontSize: 16, letterSpacing: '0.3em', color: '#c4a57a', marginTop: 10 }}>
              {TAG.toUpperCase()}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 96, height: 2, background: '#a8844f', marginBottom: 36 }} />
          <div style={{ fontFamily: serifFamily, fontSize: 76, lineHeight: 1.05, letterSpacing: '-0.01em', maxWidth: 920 }}>
            {tagline}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
    },
  );
}
