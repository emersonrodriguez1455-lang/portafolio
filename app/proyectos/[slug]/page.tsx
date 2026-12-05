import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PROJECTS, projectPath, site, type ProjectView } from '@/lib/portfolio'
import { SITE_URL } from '@/lib/site'
import { Nav } from '@/components/nav'
import { Pie } from '@/components/pie'
import { ProjectPage } from '@/components/project-page'

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }))
}

const find = (slug: string) => PROJECTS.find((p) => p.id === slug)

function describe(p: ProjectView) {
  const role = p.sections.find((s) => s.title === 'Mi rol')?.text ?? ''
  const short = role.length > 150 ? role.slice(0, role.lastIndexOf(' ', 150)) + '…' : role
  return `${p.summary} ${short ? 'Rol de Emerson Sontay: ' + short : ''}`.trim()
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = find(slug)
  if (!p) return {}
  const title = `${p.fullTitle} · Proyecto`
  const description = p.summary
  const url = projectPath(p.id)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${p.fullTitle} · ${site.name}`,
      description,
      url,
      type: 'article',
      siteName: `${site.name} · Portafolio`,
      locale: 'es_GT',
      images: [{ url: p.og, width: 1200, height: 630, alt: p.img.alt }],
    },
    twitter: { card: 'summary_large_image', title: `${p.fullTitle} · ${site.name}`, description, images: [p.og] },
  }
}

function jsonLd(p: ProjectView) {
  const url = `${SITE_URL}${projectPath(p.id)}`
  const isApp = p.technologies.length > 0
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
        '@id': `${url}#proyecto`,
        name: p.fullTitle,
        description: describe(p),
        url,
        image: `${SITE_URL}${p.og}`,
        inLanguage: 'es',
        ...(isApp
          ? { applicationCategory: p.id === 'agroalerta-ai' ? 'AgricultureApplication' : 'BusinessApplication', operatingSystem: 'Web' }
          : {}),
        ...(p.technologies.length ? { keywords: p.technologies.join(', ') } : {}),
        ...(p.demoUrl ? { sameAs: [p.demoUrl] } : {}),
        ...(p.repoUrl ? { codeRepository: p.repoUrl } : {}),
        // Trabajo en equipo: Emerson figura como colaborador, no como autor único.
        contributor: { '@id': `${SITE_URL}/#persona` },
        isPartOf: { '@id': `${SITE_URL}/#sitio` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Proyectos', item: `${SITE_URL}/#proyectos` },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
    ],
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = find(slug)
  if (!p) notFound()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }} />
      <Nav />
      <ProjectPage p={p} />
      <Pie />
    </>
  )
}
