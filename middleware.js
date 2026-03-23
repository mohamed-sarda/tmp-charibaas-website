import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: false,
});

export default function middleware(request) {
  const { pathname } = request.nextUrl;

  const currentLocale = pathname.match(/^\/(en|fr)/)?.[1];

  const response = intlMiddleware(request);

  if (currentLocale && ['en', 'fr'].includes(currentLocale)) {
    response.cookies.set('NEXT_LOCALE', currentLocale, {
      path: '/',
      maxAge: 365 * 24 * 60 * 60,
      sameSite: 'lax',
    });
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
