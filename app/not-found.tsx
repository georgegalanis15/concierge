import Link from 'next/link';

// Fallback 404 for requests outside any locale (rare — the proxy normally adds one).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Georgia, serif', background: '#f7f3ec', color: '#0f1b2d', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <main style={{ textAlign: 'center', padding: '2rem' }}>
          <h1 style={{ fontWeight: 500 }}>Page not found</h1>
          <p>
            <Link href="/" style={{ color: '#866438' }}>
              Return home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
