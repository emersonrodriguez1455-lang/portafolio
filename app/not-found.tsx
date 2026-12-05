import type { Metadata } from 'next'
import content from '@/content/content.json'
import { Nav } from '@/components/nav'
import { Pie } from '@/components/pie'

export const metadata: Metadata = { title: 'Página no encontrada', robots: { index: false } }

export default function NotFound() {
  const t = content.notFound
  return (
    <>
      <Nav />
      <main id="contenido" tabIndex={-1} className="pagina">
        <div className="contenedor pagina-in nf">
          <p className="mono">404</p>
          <h1 className="h2">{t.title}</h1>
          <p className="lead">{t.text}</p>
          <p><a className="btn btn-pri" href="/">{t.cta}</a></p>
        </div>
      </main>
      <Pie />
    </>
  )
}
