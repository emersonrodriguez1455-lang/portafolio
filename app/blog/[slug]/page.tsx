import type { Metadata } from 'next'
import Link from 'next/link'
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
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }}
      />
      <Nav current="blog" />
      <div className="page-column">
        <main id="contenido" tabIndex={-1} className="reading-column">
          <header style={{ marginBottom: 32 }}>
            <div style={{ marginBottom: 20 }}>
              <Link href="/blog" className="pill">
                ← Volver al blog
              </Link>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--muted)', marginBottom: 8 }}>
              <time dateTime={p.date}>{formatDate(p.date)}</time> · {readingMinutes(p)} min de lectura
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.3, color: 'var(--text)', marginBottom: 12 }}>
              {p.title}
            </h1>
            <p style={{ fontSize: '15.5px', color: 'var(--secondary)', lineHeight: 1.6 }}>
              {p.description}
            </p>
          </header>

          <article className="prose">
            {p.body.map((b, k) => {
              if (b.t === 'h2') return <h2 key={k}>{b.text}</h2>
              if (b.t === 'ul') return <ul key={k}>{b.items.map((li) => <li key={li}>{li}</li>)}</ul>
              if (b.t === 'code') return <pre key={k}><code>{b.code}</code></pre>
              return <p key={k}>{b.text}</p>
            })}
          </article>

          {others.length > 0 && (
            <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--line)' }}>
              <div style={{ fontSize: '13px', fontFamily: 'var(--font-medium)', fontWeight: 'var(--medium)', color: 'var(--muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Otras notas
              </div>
              {others.map((o) => (
                <Link key={o.slug} href={postPath(o.slug)} className="blog-entry">
                  <span className="blog-title">{o.title}</span>
                  <span className="blog-meta">
                    <time dateTime={o.date}>{formatDate(o.date)}</time>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}
