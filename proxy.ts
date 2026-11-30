import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const CANONICAL_ORIGIN = 'https://emersonsontay.me'

/** Google Search Console HTML verification files must keep serving on the vercel.app host. */
function isGoogleHtmlVerification(pathname: string) {
  return /^\/google[0-9a-f]+\.html$/i.test(pathname)
}

/**
 * Redirect from *.vercel.app to the custom domain when
 * REDIRECT_VERCEL_APP_TO_DOMAIN=true (production).
 */
export function proxy(request: NextRequest) {
  if (process.env.REDIRECT_VERCEL_APP_TO_DOMAIN !== 'true') {
    return NextResponse.next()
  }

  const { pathname, search } = request.nextUrl
  if (isGoogleHtmlVerification(pathname)) {
    return NextResponse.next()
  }

  const host = request.headers.get('host') ?? ''
  if (!host.endsWith('.vercel.app')) {
    return NextResponse.next()
  }

  return NextResponse.redirect(new URL(`${pathname}${search}`, CANONICAL_ORIGIN), 308)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
