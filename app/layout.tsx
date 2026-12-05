import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import content from '@/content/content.json'
import { GoogleAnalytics } from '@/components/google-analytics'
import { MicrosoftClarity } from '@/components/microsoft-clarity'
import { Motion } from '@/components/motion'
import { fontVars } from '@/lib/fonts'
import { LITE_BOOT } from '@/lib/lite'
import { SITE_URL, SEO_TITLE, SEO_DESCRIPTION, buildJsonLd } from '@/lib/site'
import './globals.css'

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'AXpbmpidLvJcGK9OF0bNBxyYlLOZGdCn8hdok-L7Hxo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO_TITLE, template: `%s · ${content.site.name}` },
  description: SEO_DESCRIPTION,
  applicationName: `${content.site.name} · Portafolio`,
  authors: [{ name: content.site.fullName, url: SITE_URL }],
  creator: content.site.fullName,
  keywords: [
    'Emerson Sontay', 'Emerson Gerardo Sontay Rodríguez', 'Emerson Sontay Rodríguez', 'desarrollador',
    'programador', 'Chimaltenango', 'Guatemala', 'backend', 'Node.js', 'React', 'portafolio',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: '/',
    siteName: `${content.site.name} · Portafolio`,
    images: [{ url: '/og-image-v3.png', width: 1200, height: 630, alt: SEO_TITLE }],
    locale: 'es_GT',
    type: 'profile',
    firstName: 'Emerson',
    lastName: 'Sontay Rodríguez',
  },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION, images: ['/og-image-v3.png'] },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
}

export const viewport: Viewport = {
  themeColor: '#121211',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LITE_BOOT }} />
        {/* En el celular el texto es el LCP: la foto no se precarga con prioridad alta para no retrasar la fuente. En escritorio la foto sí. */}
        <link rel="preload" as="image" href="/me/emerson-hero-900.webp" fetchPriority="high" media="(min-width: 1100px)" />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
        />
        {children}
        <Motion />
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
            <GoogleAnalytics />
            <MicrosoftClarity />
          </>
        )}
      </body>
    </html>
  )
}
