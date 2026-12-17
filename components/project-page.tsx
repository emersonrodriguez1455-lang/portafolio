import Link from 'next/link'
import type { ProjectView } from '@/lib/portfolio'
import { PROJECTS, projectPath } from '@/lib/portfolio'
import { Footer } from '@/components/sections'

export function ProjectPage({ p }: { p: ProjectView }) {
  const index = PROJECTS.findIndex((x) => x.id === p.id)
  const prev = PROJECTS[index - 1]
  const next = PROJECTS[index + 1]

  return (
    <div className="page-column">
      <main id="contenido" tabIndex={-1}>
        <header style={{ marginBottom: 28 }}>
          <div style={{ marginBottom: 20 }}>
            <Link href="/#proyectos" className="pill">
              ← Volver a proyectos
            </Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
            <span
              className="pill"
              style={{
                background: 'var(--fill-selected)',
                color: 'var(--text)',
                borderColor: 'var(--hairline-card)',
              }}
            >
              {p.status}
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--muted)' }}>
              {p.year}
            </span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 600, lineHeight: 1.25, color: 'var(--text)', marginBottom: 12 }}>
            {p.title}
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--secondary)', lineHeight: 1.6, maxWidth: 640 }}>
            {p.summary}
          </p>
        </header>

        {/* Ventana visual del proyecto */}
        <div className="window hairline" style={{ marginBottom: 32 }}>
          {p.video ? (
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster={p.video.poster}
              aria-label={`Video demo de ${p.title}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            >
              <source src={p.video.src} type="video/mp4" />
            </video>
          ) : (
            <img
              src={p.img.light}
              alt={p.img.alt}
              width={1440}
              height={900}
              loading="eager"
              decoding="async"
            />
          )}
        </div>

        {/* Acciones principales y stack */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '16px 20px',
            borderRadius: '12px',
            background: 'var(--card)',
            border: '1px solid var(--hairline-card)',
            marginBottom: 36,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', fontFamily: 'var(--font-medium)', fontWeight: 'var(--medium)', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 }}>
              Tecnologías
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text)' }}>
              {p.technologies.length > 0 ? p.technologies.join(', ') : p.chips.join(', ')}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {p.demoUrl && (
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Demo en vivo ↗
              </a>
            )}
            {p.repoUrl && (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill"
                style={{ padding: '8px 16px' }}
              >
                Código en GitHub ↗
              </a>
            )}
          </div>
        </div>

        {/* Flujo del sistema */}
        {p.flow && p.flow.length > 0 && (
          <div style={{ marginBottom: 36 }}>
            <h2 className="section-heading">Flujo del sistema</h2>
            <div className="mathias-list">
              {p.flow.map(([step, desc], i) => (
                <div key={i} className="mathias-row">
                  <span className="label">
                    Paso {i + 1}: {step}
                  </span>
                  <span className="value">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Secciones de detalle del proyecto */}
        <div className="prose" style={{ marginBottom: 48 }}>
          {p.sections.map((s) => (
            <section key={s.title} style={{ marginBottom: 28 }}>
              <h2>{s.title}</h2>
              {s.text && <p>{s.text}</p>}
              {s.list && (
                <ul>
                  {s.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Navegación anterior / siguiente */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            paddingTop: 24,
            borderTop: '1px solid var(--line)',
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          {prev ? (
            <Link href={projectPath(prev.id)} className="blog-title" style={{ fontSize: '14px' }}>
              ← {prev.title}
            </Link>
          ) : <span />}

          <Link href="/#proyectos" className="pill">
            Todos los proyectos
          </Link>

          {next ? (
            <Link href={projectPath(next.id)} className="blog-title" style={{ fontSize: '14px' }}>
              {next.title} →
            </Link>
          ) : <span />}
        </div>
      </main>
      <Footer />
    </div>
  )
}
