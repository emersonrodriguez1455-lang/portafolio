import type { Metadata } from 'next'
import Link from 'next/link'
import { BackLink } from '@/components/back-link'
import { notFound } from 'next/navigation'
import { POSTS, findPost, postPath, formatDate, readingMinutes, type Post } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'
import { Nav, Footer } from '@/components/sections'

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
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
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
  const i = POSTS.findIndex((x) => x.slug === p.slug)
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2)
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }} />
      <Nav current="blog" />
      <main id="contenido" tabIndex={-1} className="ppage blog">
        <div className="pp-amb" aria-hidden="true" />
        <div className="wrap">
          <div className="subnav">
            <BackLink href="/blog" label="Volver al blog" />
            <nav className="crumbs" aria-label="Ruta de navegación">
              <ol><li><Link href="/">Inicio</Link></li><li><Link href="/blog">Blog</Link></li><li aria-current="page">{p.title}</li></ol>
            </nav>
          </div>
          <article className="post">
            <header>
              <div className="bl-meta mono">
                <span>// nota {String(POSTS.length - i).padStart(2, '0')}</span><span>·</span>
                <time dateTime={p.date}>{formatDate(p.date)}</time><span>·</span><span>{readingMinutes(p)} min</span>
              </div>
              <h1 className="pp-h">{p.title}</h1>
              <p className="lede">{p.description}</p>
              <div className="bl-tags">{p.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
            </header>
            <div className="prose">
              {p.body.map((b, k) => {
                if (b.t === 'h2') return <h2 key={k}>{b.text}</h2>
                if (b.t === 'ul') return <ul key={k}>{b.items.map((li) => <li key={li}>{li}</li>)}</ul>
                if (b.t === 'code') return <pre key={k} className="code" data-lang={b.lang}><code>{b.code}</code></pre>
                return <p key={k}>{b.text}</p>
              })}
            </div>
            <footer className="post-by">
              <img src="/me/me-chip-160.webp" alt="" width={48} height={48} loading="lazy" decoding="async" />
              <div><b>{site.fullName}</b><span>Desarrollador backend · {site.location}</span></div>
              <Link className="pp-all" href="/#contacto">Contacto</Link>
            </footer>
          </article>
          {others.length > 0 && (
            <nav className="pp-more bl-more" aria-label="Más notas">
              {others.map((o) => (
                <Link key={o.slug} className="pp-nx" href={postPath(o.slug)}><span className="k">Otra nota</span><b>{o.title}</b></Link>
              ))}
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
