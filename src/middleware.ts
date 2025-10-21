import { type NextRequest, NextResponse } from 'next/server';
import { CHAIN_KEYS, DEFAULT_CHAIN_KEY } from '@/config/chains.config';
import { getContentSecurityPolicy } from '@/config/headers/csp';

const keys = CHAIN_KEYS.join('|');
const allowedPaths: (string | RegExp)[] = [
  new RegExp(`^/(${keys})$`),
  new RegExp(`^/(${keys})/(storage|buckets|payments|trash|settings)$`),
  new RegExp(`^/(${keys})/buckets(?:/.*)?$`),
];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (!isPathAllowed(pathname)) {
    return redirectHome(request);
  }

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
  // response.headers.set('Content-Security-Policy', csp);

  return response;
}

function redirectHome(request: NextRequest) {
  return redirect(request, `/${DEFAULT_CHAIN_KEY}`);
}

function redirect(request: NextRequest, path: string, code?: number) {
  return NextResponse.redirect(new URL(path, request.url), code);
}

function isPathAllowed(pathname: string): boolean {
  return allowedPaths.some((path) => {
    if (path instanceof RegExp) {
      return path.test(pathname);
    }

    return path === pathname;
  });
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
