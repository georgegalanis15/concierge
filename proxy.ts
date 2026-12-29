import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Next.js 16 "proxy" (formerly middleware): handles locale detection and the /es prefix.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, the generated apple-icon and any path containing a dot
  // (files like robots.txt, sitemap.xml, icon.svg).
  matcher: '/((?!api|_next|_vercel|apple-icon|.*\\..*).*)',
};
