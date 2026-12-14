import type { NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';
import { defaultLocale, locales } from '@/i18n/config';

export function middleware(request: NextRequest) {
  return i18nRouter(request, { locales, defaultLocale, prefixDefault: false, localeDetector: false });
}

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
