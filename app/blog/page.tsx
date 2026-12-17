import type { Metadata } from 'next'
import Link from 'next/link'
import { POSTS, postPath, formatDate } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'
import { Nav, Footer } from '@/components/sections'

const description = `Notas de ${site.name}, desarrollador de Chimaltenango, Guatemala: backend con Node.js y Express, hackathons, soporte TI y lo que voy aprendiendo.`

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
  openGraph: {
    title: `Blog · ${site.name}`,
    description,
    url: '/blog',
    type: 'website',
    siteName: `${site.name} · Portafolio`,
    locale: 'es_GT',
    images: [{ url: '/og-image-v3.png', width: 1200, height: 630 }],
  },
}

function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: `Blog · ${site.name}`,
        description,
        inLanguage: 'es',
        author: { '@id': `${SITE_URL}/#persona` },
        isPartOf: { '@id': `${SITE_URL}/#sitio` },
        blogPost: POSTS.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE_URL}${postPath(p.slug)}`,
          datePublished: p.date,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  }
}

export default function BlogIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }}
      />
      <Nav current="blog" />
      <div className="page-column">
        <main id="contenido" tabIndex={-1}>
          <header className="hero-header" style={{ marginBottom: 36 }}>
            <div className="hero-bio">
              <img
                src="/me/me-chip-160.webp"
                alt="Emerson Sontay"
                width={56}
                height={56}
                className="hero-avatar"
                loading="eager"
                decoding="async"
              />
              <div>
                <h1 className="hero-name">Blog</h1>
                <p className="hero-role">Notas y aprendizajes por {site.name}</p>
              </div>
            </div>

            <Link href="/" className="pill">
              ← Inicio
            </Link>
          </header>

          <p className="hero-intro" style={{ marginBottom: 28 }}>
            Notas sobre backend, proyectos y lo que voy aprendiendo como desarrollador en Chimaltenango, Guatemala.
          </p>

          <div style={{ marginTop: 24 }}>
            {POSTS.map((p) => (
              <Link key={p.slug} href={postPath(p.slug)} className="blog-entry">
                {p.thumb && (
                  <img
                    src={p.thumb}
                    alt=""
                    width={72}
                    height={48}
                    className="blog-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="blog-entry-content">
                  <span className="blog-title">{p.title}</span>
                  <span className="blog-meta">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
