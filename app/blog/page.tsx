import type { Metadata } from 'next'
import Link from 'next/link'
import { BackLink } from '@/components/back-link'
import { POSTS, postPath, formatDate, readingMinutes } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'
import { Nav, Footer } from '@/components/sections'

const description = `Notas de ${site.name}, desarrollador de Chimaltenango, Guatemala: backend con Node.js y Express, hackathons, soporte TI y lo que voy aprendiendo.`

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
  openGraph: { title: `Blog · ${site.name}`, description, url: '/blog', type: 'website', siteName: `${site.name} · Portafolio`, locale: 'es_GT', images: [{ url: '/og-image-v3.png', width: 1200, height: 630 }] },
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
        blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}${postPath(p.slug)}`, datePublished: p.date })),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }} />
      <Nav current="blog" />
      <main id="contenido" tabIndex={-1} className="ppage blog">
        <div className="pp-amb" aria-hidden="true" />
        <div className="wrap">
          <div className="subnav">
            <BackLink href="/" label="Volver al inicio" />
            <nav className="crumbs" aria-label="Ruta de navegación">
              <ol><li><Link href="/">Inicio</Link></li><li aria-current="page">Blog</li></ol>
            </nav>
          </div>
          <header className="head bl-head">
            <div><div className="eyebrow">// blog</div><h1 className="pp-h">Blog</h1></div>
            <div className="bl-intro">
              <p>Notas cortas sobre backend, proyectos y lo que voy aprendiendo como desarrollador.</p>
              <div className="bl-author">
                <img src="/me/me-chip-160.webp" alt="" width={28} height={28} loading="lazy" decoding="async" />
                <span>Escrito por <b>{site.name}</b></span>
              </div>
            </div>
          </header>
          <div className="bl-list">
            {POSTS.map((p, i) => (
              <Link key={p.slug} href={postPath(p.slug)} className="bl-card">
                <span className="bl-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div className="bl-meta mono"><time dateTime={p.date}>{formatDate(p.date)}</time><span>·</span><span>{readingMinutes(p)} min de lectura</span></div>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <div className="bl-tags">{p.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
