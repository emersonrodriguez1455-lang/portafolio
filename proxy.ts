import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const CANONICAL_ORIGIN = 'https://emersonsontay.me'

/**
 * Redirect from *.vercel.app to the custom domain.
 * Kept off until DNS for emersonsontay.me is live: set
 * REDIRECT_VERCEL_APP_TO_DOMAIN=true in Vercel, then redeploy.
 */
export function proxy(request: NextRequest) {
  if (process.env.REDIRECT_VERCEL_APP_TO_DOMAIN !== 'true') {
    return NextResponse.next()
  }

  const host = request.headers.get('host') ?? ''
  if (!host.endsWith('.vercel.app')) {
    return NextResponse.next()
  }

  const { pathname, search } = request.nextUrl
  return NextResponse.redirect(new URL(`${pathname}${search}`, CANONICAL_ORIGIN), 308)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
