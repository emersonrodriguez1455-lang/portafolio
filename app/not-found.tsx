import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav, Footer } from '@/components/sections'

export const metadata: Metadata = { title: 'Página no encontrada', robots: { index: false } }

export default function NotFound() {
  return (
    <>
      <Nav />
      <div className="page-column">
        <main id="contenido" tabIndex={-1} style={{ textAlign: 'center', padding: '80px 0' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '14px', color: 'var(--muted)', marginBottom: 12 }}>
            Error 404
          </p>
          <h1 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>
            Esta página no existe
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--secondary)', marginBottom: 32, maxWidth: 440, margin: '0 auto 32px' }}>
            Puede que el enlace esté mal escrito o que la página se haya movido.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn-primary" href="/">
              Ir al inicio
            </Link>
            <Link className="pill" href="/#proyectos">
              Ver proyectos
            </Link>
            <Link className="pill" href="/blog">
              Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
