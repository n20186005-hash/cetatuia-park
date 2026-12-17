import createMiddleware from 'next-intl/middleware';
import type {NextRequest} from 'next/server';
import {routing} from './i18n/routing';
import {languageUrls} from './lib/metadata';

const localize = createMiddleware({...routing, alternateLinks: false});

export default function middleware(request: NextRequest) {
  const response = localize(request);
  // Keep HTTP alternates aligned with HTML. Unprefixed URLs negotiate a locale.
  const match = /^\/(?:zh|en)(\/.*)?$/.exec(request.nextUrl.pathname);
  if (match && response.status === 200) {
    const languages = languageUrls(match[1] ?? '');
    response.headers.set('Link', Object.entries(languages)
      .map(([lang, url]) => `<${url}>; rel="alternate"; hreflang="${lang}"`)
      .join(', '));
  }
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
