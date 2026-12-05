import type { Metadata } from 'next'
import Link from 'next/link'
import { BackLink } from '@/components/back-link'
import { notFound } from 'next/navigation'
import { POSTS, findPost, postPath, formatDate, readingMinutes, type Post } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'
import { Nav } from '@/components/nav'
import { Pie } from '@/components/pie'

export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = findPost(slug)
  if (!p) return {}
  const url = postPath(p.slug)
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    keywords: p.tags,
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      type: 'article',
      publishedTime: p.date,
      authors: [site.fullName],
      tags: p.tags,
      siteName: `${site.name} · Portafolio`,
      locale: 'es_GT',
      images: [{ url: '/og-image-v3.png', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: ['/og-image-v3.png'] },
  }
}

function jsonLd(p: Post) {
  const url = `${SITE_URL}${postPath(p.slug)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#articulo`,
        headline: p.title,
        description: p.description,
        url,
        mainEntityOfPage: url,
        datePublished: p.date,
        dateModified: p.date,
        inLanguage: 'es',
        keywords: p.tags.join(', '),
        image: `${SITE_URL}/og-image-v3.png`,
        author: { '@type': 'Person', '@id': `${SITE_URL}/#persona`, name: site.fullName, url: `${SITE_URL}/` },
        publisher: { '@id': `${SITE_URL}/#persona` },
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Escritos', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
    ],
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = findPost(slug)
  if (!p) notFound()
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="contenido" tabIndex={-1} className="pagina">
        <div className="contenedor pagina-in">
          <div className="subnav">
            <BackLink href="/blog" label="Volver a escritos" />
            <nav className="migas" aria-label="Ruta de navegación">
              <ol><li><Link href="/">Inicio</Link></li><li><Link href="/blog">Escritos</Link></li><li aria-current="page">{p.title}</li></ol>
            </nav>
          </div>
          <article className="hoja nota">
            <header>
              <p className="mono">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span> · {readingMinutes(p)} min</span>
              </p>
              <h1 className="h2">{p.title}</h1>
              <p className="lead">{p.description}</p>
            </header>
            <div className="prosa">
              {p.body.map((b, k) => {
                if (b.t === 'h2') return <h2 key={k}>{b.text}</h2>
                if (b.t === 'ul') return <ul key={k}>{b.items.map((li) => <li key={li}>{li}</li>)}</ul>
                if (b.t === 'code') return <pre key={k}><code>{b.code}</code></pre>
                return <p key={k}>{b.text}</p>
              })}
            </div>
            <footer className="nota-pie">
              <p><b>{site.fullName}</b><span>Desarrollador Backend · {site.location}</span></p>
              <Link className="enlace" href="/#contacto">Contacto</Link>
            </footer>
          </article>
          {others.length > 0 && (
            <nav className="caso-mas" aria-label="Más notas">
              {others.map((o) => (
                <Link key={o.slug} className="enlace" href={postPath(o.slug)}>{o.title}</Link>
              ))}
            </nav>
          )}
        </div>
      </main>
      <Pie />
    </>
  )
}
