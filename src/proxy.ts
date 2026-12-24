import {NextRequest} from 'next/server';
import createMiddleware from 'next-intl/middleware';

import {getRegionLanguage} from './i18n/region';
import {routing} from './i18n/routing';

const handleLocale = createMiddleware(routing);

/**
 * Opens the site in the first of these that it supports: the language that the visitor chose before, the languages of
 * the browser, the language of the country (Vercel finds it from the IP), and English.
 */
export default function proxy(request: NextRequest) {
  const regionLanguage = getRegionLanguage(request.headers.get('x-vercel-ip-country'));
  if (!regionLanguage) return handleLocale(request);

  // As the least preferred language of the browser, it only counts when none of the others is supported
  const headers = new Headers(request.headers);
  const browserLanguages = headers.get('accept-language');
  headers.set('accept-language', [browserLanguages, `${regionLanguage};q=0.001`].filter(Boolean).join(','));
  return handleLocale(new NextRequest(request, {headers}));
}

export const config = {
  // Everything except the files and what belongs to Next.js and Vercel
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
