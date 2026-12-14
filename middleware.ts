import { NextResponse, type NextRequest } from 'next/server';
import { i18nRouter } from 'next-i18n-router';
import { defaultLocale, locales } from '@/i18n/config';

export function middleware(request: NextRequest) {
  // essays are only written in English, whatever language the reader picked
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/writing/')) {
    return NextResponse.rewrite(new URL(`/${defaultLocale}${pathname}`, request.url));
  }
  return i18nRouter(request, { locales, defaultLocale, prefixDefault: false });
}

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
