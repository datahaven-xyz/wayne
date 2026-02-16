import { type NextRequest, NextResponse } from 'next/server';
import { CHAIN_KEYS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import { getContentSecurityPolicy } from '@/config/headers/csp';
import { PAGE_KEYS_LIST, PageKeys } from '@/config/pages.config';
import { env } from '@/env.mjs';

const keys = CHAIN_KEYS.join('|');
const allowedPaths: (string | RegExp)[] = [
  new RegExp(`^/(${keys})$`),
  new RegExp(`^/(${keys})/(${PAGE_KEYS_LIST.join('|')})$`),
  new RegExp(`^/(${keys})/${PageKeys.BUCKETS}(?:/.*)?$`),
  new RegExp(`^/share/(${keys})/buckets/(?:.*)?$`),
  new RegExp(`^/preview/(${keys})/0x[a-fA-F0-9]{64}/0x[a-fA-F0-9]{64}$`),
];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (!isPathAllowed(pathname) || isPageDisabled(pathname)) {
    return redirectHome(request);
  }

  return emptyQueryParamsMiddleware(request);
}

function redirectHome(request: NextRequest) {
  return redirect(request, `/${DEFAULT_CHAIN_KEY}`);
}

function redirectToBaseURL(request: NextRequest) {
  return redirect(request, request.nextUrl.pathname, 301);
}

function redirect(request: NextRequest, path: string, code?: number) {
  return NextResponse.redirect(new URL(path, request.url), code);
}

function emptyQueryParamsMiddleware(request: NextRequest) {
  if (request.nextUrl.searchParams.size) {
    return redirectToBaseURL(request);
  }

  return next(request);
}

function next(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = getContentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set('Content-Security-Policy', csp);

  return response;
}

function isPathAllowed(pathname: string): boolean {
  return allowedPaths.some((path) => {
    if (path instanceof RegExp) {
      return path.test(pathname);
    }

    return path === pathname;
  });
}

function isPageDisabled(pathname: string): boolean {
  // Parse pathname to extract chain key and page key
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return false;
  }

  const chainKey = segments[0]?.toLowerCase();
  const pageKey = segments[1]?.toLowerCase();

  return env.NEXT_PUBLIC_PAGES_DISABLED?.some(
    (disabled: { chainKey: string; pageKey: string }) =>
      disabled.chainKey === chainKey && disabled.pageKey === pageKey,
  );
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - fonts
     * - images
     * - monitoring (Sentry)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|fonts|images|monitoring|.well-known|_p/api|_p/js).*)',
  ],
};
