import type { Metadata } from 'next'
import Link from 'next/link'
import { BackLink } from '@/components/back-link'
import { POSTS, postPath, formatDateCorta, readingMinutes } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'
import { Nav } from '@/components/nav'
import { Pie } from '@/components/pie'

const description = 'Notas cortas sobre lo que voy aprendiendo.'

export const metadata: Metadata = {
  title: 'Escritos',
  description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
  openGraph: { title: `Escritos · ${site.name}`, description, url: '/blog', type: 'website', siteName: `${site.name} · Portafolio`, locale: 'es_GT', images: [{ url: '/og-image-v3.png', width: 1200, height: 630 }] },
}

function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: `Escritos · ${site.name}`,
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
          { '@type': 'ListItem', position: 2, name: 'Escritos', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  }
}

export default function BlogIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="contenido" tabIndex={-1} className="pagina banda">
        <div className="contenedor pagina-in">
          <div className="subnav">
            <BackLink href="/" label="Volver al inicio" />
            <nav className="migas" aria-label="Ruta de navegación">
              <ol><li><Link href="/">Inicio</Link></li><li aria-current="page">Escritos</li></ol>
            </nav>
          </div>
          <header className="pagina-head">
            <p className="mono">Pliego 07</p>
            <h1 className="h2">Escritos</h1>
            <p className="lead medida">{description}</p>
            <p className="firma-autor">Escrito por <b>{site.name}</b></p>
          </header>
          <div className="lista-escritos">
            {POSTS.map((p) => (
              <Link key={p.slug} href={postPath(p.slug)} className="fila-escrito">
                <time className="mono" dateTime={p.date}>{formatDateCorta(p.date)}</time>
                <span className="titulo">{p.title} <span className="flecha" aria-hidden="true">→</span></span>
                <span className="escrito-desc">{p.description}</span>
                <span className="mono mins">{readingMinutes(p)} min</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Pie />
    </>
  )
}
