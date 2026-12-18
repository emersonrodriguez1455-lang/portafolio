import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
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
import { CvViewer } from '@/components/cv-viewer'

const title = SEO_TITLE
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
    'programador', 'Chimaltenango', 'Guatemala', 'backend', 'Node.js', 'Express', 'SQL', 'portafolio',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    title,
    description: content.hero.summary,
    url: '/',
    siteName: `${content.site.name} · Portafolio`,
    images: [{ url: '/og-image-v4.png', width: 1200, height: 630, alt: title }],
    locale: 'es_GT',
    type: 'profile',
    firstName: 'Emerson',
    lastName: 'Sontay Rodríguez',
  },
  twitter: { card: 'summary_large_image', title, description: SEO_DESCRIPTION, images: ['/og-image-v4.png'] },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfdfd' },
    { media: '(prefers-color-scheme: dark)', color: '#161616' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.classList.add("theme-"+t);document.documentElement.style.colorScheme=t;}}catch(e){}})();`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-GT" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LITE_BOOT }} />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
        />
        {children}
        <Motion />
        <Lightbox />
        <CvViewer />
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
