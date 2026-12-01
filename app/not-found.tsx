import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/nav'

export const metadata: Metadata = { title: 'Página no encontrada', robots: { index: false } }

/** 404 propio: mismo nav y una salida clara al inicio (antes era la página genérica de Next, sin enlaces). */
export default function NotFound() {
  return (
    <>
      <Nav current="" />
      <main id="contenido" tabIndex={-1} className="ppage nf">
        <div className="wrap">
          <div className="eyebrow">// error 404</div>
          <h1 className="pp-h">Esta página no existe</h1>
          <p className="nf-p">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
          <div className="nf-btns">
            <Link className="btn primary" href="/">Ir al inicio</Link>
            <Link className="btn ghost" href="/#proyectos">Ver proyectos</Link>
            <Link className="btn ghost" href="/blog">Blog</Link>
          </div>
        </div>
      </main>
    </>
  )
}
