import Link from 'next/link'
import { content, site, CERTIFICATIONS } from '@/lib/portfolio'
import { POSTS, postPath, formatDate } from '@/lib/blog'
export { Nav } from '@/components/nav'

/** 1. Portada (#inicio) */
export function Hero() {
  return (
    <section className="section" id="inicio" style={{ paddingTop: 0 }}>
      <header className="hero-header">
        <div className="hero-bio">
          <img
            src="/me/me-chip-160.webp"
            alt="Foto de Emerson Sontay"
            width={60}
            height={60}
            className="hero-avatar"
            loading="eager"
            decoding="async"
          />
          <div>
            <h1 className="hero-name">{site.name}</h1>
            <p className="hero-role">{site.role}</p>
          </div>
        </div>

        <div className="hero-actions" role="group" aria-label="Enlaces rápidos">
          <a className="hero-btn hero-btn-cv" href={site.cvUrl} download>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>
            Ver CV
          </a>
          <a className="hero-btn" href="#contacto">
            Contacto
          </a>
        </div>
      </header>

      <p className="hero-intro">
        {content.hero.summary}
      </p>
    </section>
  )
}

/** 2. Soporte TI práctico (#soporte): visible justo después de la portada */
type SupportItem = { label: string; text: string }
export function SupportBlock() {
  const sp = content.about.supportPractice as { title: string; label: string; text: string; items?: SupportItem[] } | undefined
  if (!sp) return null
  const items: SupportItem[] = sp.items && sp.items.length > 0 ? sp.items : [{ label: sp.label, text: sp.text }]
  return (
    <section className="section support-section" id="soporte" aria-labelledby="heading-soporte">
      <h2 className="section-heading" id="heading-soporte">{sp.title}</h2>
      <p className="support-lead">{sp.label}.</p>
      <div className="mathias-list">
        {items.map((it) => (
          <div key={it.label} className="mathias-row support-row">
            <span className="label">{it.label}</span>
            <span className="value">{it.text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/** 3. Stack y herramientas (#stack) */
export function Stack() {
  const stack = content.stack ?? [
    { category: 'Backend', items: 'Node.js, Express, APIs REST' },
    { category: 'Bases de datos', items: 'SQL (PostgreSQL, MySQL), Supabase' },
    { category: 'Frontend de apoyo', items: 'React, Next.js, HTML, CSS, JavaScript' },
    { category: 'Herramientas', items: 'Git, GitHub, Linux, Vercel, Render' },
  ]

  return (
    <section className="section" id="stack" aria-labelledby="heading-stack">
      <h2 className="section-heading" id="heading-stack">Stack y herramientas</h2>
      <div className="mathias-list">
        {stack.map((s) => (
          <div key={s.category} className="mathias-row">
            <span className="label">{s.category}</span>
            <span className="value">{s.items}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/** 4. Trayectoria + Sobre mí (#trayectoria) */
import { TrajectoryIcons, ProjectLogo } from '@/components/project-icons'

export function Trajectory() {
  const traj = content.about.trajectory ?? []
  const [bio] = content.about.paragraphs

  const customSwatches: Record<string, string> = {
    'Agroindustria LEGUMEX': 'light-dark(#2f6b3a, #5ab86b)',
    'Liceo Cristiano Hispanoamericano': 'light-dark(#6b4f9a, #a98be0)',
    'Universidad Mariano Gálvez': 'light-dark(#1f4e8c, #7fa9e6)',
  }

  return (
    <section className="section" id="trayectoria" aria-labelledby="heading-trayectoria">
      <h2 className="section-heading" id="heading-trayectoria">Trayectoria y Sobre mí</h2>

      <ul className="rows" aria-label="Historial formativo y profesional">
        {traj.map((item, i) => (
          <li
            key={i}
            className="row"
            tabIndex={0}
            style={{ cursor: 'default', ['--brand' as string]: customSwatches[item.company] || item.swatch || 'var(--accent)' }}
          >
            <span
              className="swatch-icon"
              aria-hidden="true"
            >
              {item.company === 'Agroindustria LEGUMEX' ? (
                <ProjectLogo id="Agroindustria LEGUMEX" />
              ) : (
                TrajectoryIcons[item.company] || <span className="swatch" />
              )}
            </span>
            <span className="company">{item.company}</span>
            <span className="role">{item.role}</span>
            <span className="rule" aria-hidden="true" />
            <span className="years">{item.years}</span>
          </li>
        ))}
      </ul>

      <div className="trajectory-note">
        <p>{bio}</p>
        <p className="ai-line">{content.about.aiLine}</p>
      </div>

      {CERTIFICATIONS.length > 0 && (
        <div className="sub-block" id="certificaciones" aria-labelledby="heading-certificaciones">
          <h3 className="section-heading sub-heading" id="heading-certificaciones">Certificaciones</h3>
          <ul className="rows" aria-label="Certificaciones">
            {CERTIFICATIONS.map((c, i) => {
              const inner = (
                <>
                  <span className="company">{c.title}</span>
                  <span className="role">{c.issuer}</span>
                  <span className="rule" aria-hidden="true" />
                  <span className="years">{c.status}</span>
                </>
              )
              return (
                <li key={i}>
                  {c.url ? (
                    <a className="row cert-row" href={c.url} target="_blank" rel="noopener noreferrer">
                      {inner}
                      <span aria-hidden="true" className="cert-ext">↗</span>
                    </a>
                  ) : (
                    <div className="row cert-row">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

/** 5. Blog (#blog) */
export function BlogSection() {
  return (
    <section className="section" id="blog" aria-labelledby="heading-blog">
      <h2 className="section-heading" id="heading-blog">Blog</h2>
      <div>
        {POSTS.map((p) => (
          <Link key={p.slug} href={postPath(p.slug)} className="blog-entry">
            {p.thumb && (
              <img
                src={p.thumb}
                alt=""
                width={72}
                height={48}
                className="blog-thumb"
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="blog-entry-content">
              <span className="blog-title">{p.title}</span>
              <span className="blog-meta">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** 6. Contacto (#contacto) */
export function Contact() {
  return (
    <section className="section" id="contacto" aria-labelledby="heading-contacto">
      <h2 className="section-heading" id="heading-contacto">Contacto</h2>

      <div className="contact-block hairline">
        <div className="contact-header">
          <h3 className="contact-title">{content.contact.title}</h3>
          <p className="contact-avail">{content.contact.message}</p>
          <p className="contact-avail" style={{ color: 'var(--muted)', fontSize: '13px' }}>
            {content.contact.availability}
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-person">
            <img
              src="/me/me-chip-160.webp"
              alt="Emerson Sontay"
              width={48}
              height={48}
              className="contact-avatar"
              loading="lazy"
              decoding="async"
            />
            <div>
              <div className="contact-name">{site.name}</div>
              <div className="contact-role">{site.role}</div>
            </div>
          </div>

          <a className="btn-primary" href={`mailto:${site.email}`}>
            Escribir correo
          </a>
        </div>

        <div className="contact-bottom-bar" role="navigation" aria-label="Enlaces de contacto directo">
          <a
            className="contact-bottom-col"
            href={site.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="contact-bottom-col"
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="contact-bottom-col"
            href={`mailto:${site.email}`}
          >
            Correo
          </a>
        </div>
      </div>
    </section>
  )
}

/** Footer */
export function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 {site.fullName} · {site.location}</span>
    </footer>
  )
}
