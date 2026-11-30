import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import content from '@/content/content.json'
import { GoogleAnalytics } from '@/components/google-analytics'
import { MicrosoftClarity } from '@/components/microsoft-clarity'
import { SITE_URL, SEO_TITLE, SEO_DESCRIPTION, buildJsonLd } from '@/lib/site'
import { LITE_BOOT } from '@/lib/lite'
import './globals.css'
import './ux.css'
import { Motion } from '@/components/motion'
import { Lightbox } from '@/components/lightbox'

// Clash Display y Satoshi (Fontshare) se sirven desde /public/fonts; JetBrains Mono con @fontsource.

const title = SEO_TITLE
// Código público de Google Search Console (no es secreto); se puede sobrescribir con la variable de entorno
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'AXpbmpidLvJcGK9OF0bNBxyYlLOZGdCn8hdok-L7Hxo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${content.site.name}` },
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
    title,
    description: content.hero.summary,
    url: '/',
    siteName: `${content.site.name} · Portafolio`,
    images: [{ url: '/og-image-v3.png', width: 1200, height: 630, alt: title }],
    locale: 'es_GT',
    type: 'profile',
    firstName: 'Emerson',
    lastName: 'Sontay Rodríguez',
  },
  twitter: { card: 'summary_large_image', title, description: SEO_DESCRIPTION, images: ['/og-image-v3.png'] },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
}

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
  width: 'device-width',
  initialScale: 1,
  // Permite usar env(safe-area-inset-*) para la barra de pestañas en iPhone
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-GT" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LITE_BOOT }} />
        <link rel="preload" href="/fonts/clash-display-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/satoshi-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      {/* Algunas extensiones del navegador agregan atributos al <body> antes de hidratar; se ignoran solo en este nodo */}
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          // JSON-LD de schema.org (Person, WebSite y ProfilePage) para buscadores y asistentes de IA
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
        />
        {children}
        <Motion />
        <Lightbox />
        {process.env.NODE_ENV === 'production' && (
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