import Link from 'next/link'
import type { ProjectView } from '@/lib/portfolio'
import { PROJECTS, projectPath } from '@/lib/portfolio'
import { Footer } from '@/components/sections'
import { ProjectClose } from '@/components/project-close'
import { BRAND, BTN, ProjectLogo } from '@/components/project-icons'
import { ProjectVideo } from '@/components/project-video'
import { ThemeImg } from '@/components/theme-img'

export function ProjectPage({ p }: { p: ProjectView }) {
  const index = PROJECTS.findIndex((x) => x.id === p.id)
  const prev = PROJECTS[index - 1]
  const next = PROJECTS[index + 1]
  const brandColor = BRAND[p.id] || 'var(--accent)'

  return (
    <div className="page-column project-column" style={{ position: 'relative' }}>
      <ProjectClose />
      <main id="contenido" tabIndex={-1}>
        <header style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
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
          <div className="project-hero-title" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span className="project-hero-logo"><ProjectLogo id={p.id} size={26} /></span>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 600, lineHeight: 1.25, color: 'var(--text)', margin: 0 }}>
              {p.title}
            </h1>
          </div>
          <p style={{ fontSize: '16px', color: 'var(--secondary)', lineHeight: 1.6, maxWidth: 640 }}>
            {p.summary}
          </p>
          {(p.demoUrl || p.landingUrl || p.apkUrl) && (
          <div className="project-top-actions" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
            {p.demoUrl && (
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: BTN[p.id] || '#2f6f3e',
                  color: '#ffffff',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                Demo en vivo ↗
              </a>
            )}
            {p.landingUrl && (
              <a href={p.landingUrl} target="_blank" rel="noopener noreferrer" style={{ background: BTN[p.id] || '#5a3420', color: '#ffffff', padding: '8px 16px', minHeight: 44, borderRadius: '9999px', textDecoration: 'none', fontSize: '14px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                Ver landing ↗
              </a>
            )}
            {p.apkUrl && (
              <a
                href={p.apkUrl}
                style={{
                  background: BTN[p.id] || '#2f6f3e',
                  color: '#ffffff',
                  padding: '8px 16px',
                  minHeight: 44,
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                Descargar APK ↓
              </a>
            )}
          </div>
          )}
        </header>

        {/* Ventana visual del proyecto */}
        <div className={`media-stage${p.video ? ' is-video' : ''}`}>
        <div className={`window hairline${p.video ? '' : ' window-image'}`} {...(p.video ? {} : { 'data-zoom': '', 'data-zoom-group': p.id, 'data-zoom-cap': p.img.alt, role: 'button', tabIndex: 0, 'aria-label': `Ampliar imagen: ${p.img.alt}` })}>
          {p.video ? (
            <ProjectVideo
              src={p.video.src}
              poster={p.video.poster}
              muted
              playsInline
            />
          ) : (
            <ThemeImg light={p.img.light} dark={p.img.dark} alt={p.img.alt} width={1440} height={900} loading="eager" className="window-img" />
          )}
        </div>
        </div>

        {/* Sistema móvil (solo si el proyecto define capturas móviles) */}
        {p.mobileShowcase && p.mobileShowcase.screens.length > 0 && (
          <section className="mobile-showcase" aria-labelledby="heading-sistema-movil">
            <h2 className="section-heading" id="heading-sistema-movil">{p.mobileShowcase.title}</h2>
            {p.mobileShowcase.intro && <p className="mobile-showcase-intro">{p.mobileShowcase.intro}</p>}
            <ul className="phone-row" aria-label="Pantallas del sistema móvil">
              {p.mobileShowcase.screens.map((s) => (
                <li key={s.src} className="phone-item">
                  <figure className="phone-frame" data-zoom="" data-zoom-group={p.id} data-zoom-cap={s.caption || s.alt} role="button" tabIndex={0} aria-label={`Ampliar imagen: ${s.alt}`}>
                    <img src={s.src} alt={s.alt} width={585} height={1266} loading="lazy" decoding="async" />
                  </figure>
                  <p className="phone-caption">{s.caption}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Caso visual: capturas reales del flujo (solo proyectos que lo definen) */}
        {p.caseStudy && p.caseStudy.steps.length > 0 && (
          <section className="case-study" aria-labelledby="heading-caso-visual">
            <h2 className="section-heading" id="heading-caso-visual">{p.caseStudy.title}</h2>
            {p.caseStudy.intro && <p className="case-intro">{p.caseStudy.intro}</p>}
            <ol className="case-steps">
              {p.caseStudy.steps.map((s, i) => (
                <li key={s.src} className="case-step">
                  <figure className="window hairline case-shot" data-zoom="" data-zoom-group={p.id} data-zoom-cap={s.alt} role="button" tabIndex={0} aria-label={`Ampliar imagen: ${s.alt}`}>
                    <ThemeImg light={s.src} dark={s.srcDark} alt={s.alt} width={1440} height={900} />
                  </figure>
                  <div className="case-text">
                    <h3 className="case-title">
                      <span className="case-num">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </h3>
                    <dl className="case-notes">
                      <dt>Problema</dt>
                      <dd>{s.problem}</dd>
                      <dt>Por qué así</dt>
                      <dd>{s.decision}</dd>
                      <dt>Cómo</dt>
                      <dd>{s.tech}</dd>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Acciones principales y stack (Problema / Aporte / Stack con hairlines) */}
        <div style={{ marginBottom: 36, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <dl className="project-detail-grid" style={{ marginBottom: '16px' }}>
            {p.problem && (
              <>
                <dt style={{ color: 'var(--muted)', fontSize: '14px', borderTop: '1px solid var(--line)', paddingTop: '12px', marginTop: '12px' }}>Problema</dt>
                <dd style={{ color: 'var(--text)', fontSize: '15px', paddingTop: '12px', marginTop: '12px', borderTop: '1px solid var(--line)' }}>{p.problem}</dd>
              </>
            )}
            {p.contribution && (
              <>
                <dt style={{ color: 'var(--muted)', fontSize: '14px', borderTop: '1px solid var(--line)', paddingTop: '12px', marginTop: '12px' }}>Aporte</dt>
                <dd style={{ color: 'var(--text)', fontSize: '15px', paddingTop: '12px', marginTop: '12px', borderTop: '1px solid var(--line)' }}>{p.contribution}</dd>
              </>
            )}
            {p.chips.length > 0 && (
              <>
                <dt style={{ color: 'var(--muted)', fontSize: '14px', borderTop: '1px solid var(--line)', paddingTop: '12px', marginTop: '12px' }}>Stack</dt>
                <dd style={{ color: 'var(--text)', fontSize: '14px', paddingTop: '12px', marginTop: '12px', borderTop: '1px solid var(--line)' }}>{p.chips.join(', ')}</dd>
              </>
            )}
          </dl>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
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
