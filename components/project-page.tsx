import Link from 'next/link'
import { preload } from 'react-dom'
import type { ProjectView } from '@/lib/portfolio'
import { PROJECTS, projectPath } from '@/lib/portfolio'
import { BackLink } from '@/components/back-link'
import { Lightbox } from '@/components/lightbox'
import { Marcas } from '@/components/pliego'

const small = (u: string) => u.replace(/\.webp$/, '-720.webp')
const posterOf = (u: string) => u.replace(/\.jpg$/, '.webp')

function Shots({ p, eager = false, sizes }: { p: ProjectView; eager?: boolean; sizes: string }) {
  const imgs: [string, string][] = p.img.dark ? [['Día', p.img.light], ['Noche', p.img.dark]] : [['Captura', p.img.light]]
  const w = p.img.dark ? 1440 : 1280
  const h = p.img.dark ? 900 : 800
  return (
    <div className={`tomas${imgs.length === 1 ? ' una' : ''}`}>
      {imgs.map(([n, u]) => (
        <figure key={n} className="toma">
          <button type="button" className="zoom" data-zoom={u} data-zoom-group={p.id} data-zoom-alt={`${p.img.alt} (${n.toLowerCase()})`} aria-label={`Ampliar captura: ${n.toLowerCase()}`}>
            <img src={u} srcSet={`${small(u)} 720w, ${u} ${w}w`} sizes={sizes} alt={`${p.img.alt} (${n.toLowerCase()})`} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchPriority: 'high' as const } : {})} />
          </button>
          <figcaption className="mono">{n}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function ProjectPage({ p }: { p: ProjectView }) {
  const index = PROJECTS.findIndex((x) => x.id === p.id)
  const prev = PROJECTS[index - 1]
  const next = PROJECTS[index + 1]
  const stack = p.technologies.length ? p.technologies : null
  if (p.video) preload(posterOf(p.video.poster), { as: 'image', fetchPriority: 'high' })
  else preload(p.img.light, { as: 'image', fetchPriority: 'high', imageSrcSet: `${small(p.img.light)} 720w, ${p.img.light} ${p.img.dark ? 1440 : 1280}w`, imageSizes: '(max-width: 820px) 92vw, 720px' })

  return (
    <main id="contenido" tabIndex={-1} className="pagina">
      <div className="contenedor pagina-in">
        <div className="subnav">
          <BackLink href="/#proyectos" />
          <nav className="migas" aria-label="Ruta de navegación">
            <ol>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/#proyectos">Proyectos</Link></li>
              <li aria-current="page">{p.title}</li>
            </ol>
          </nav>
        </div>

        <article className="hoja caso">
          <Marcas tono="papel" />
          <header className="caso-top">
            <p className="mono">Proyecto {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</p>
            <span className="etiqueta">{p.status}</span>
            <h1 className="h2">{p.title}</h1>
            <p className="lead">{p.summary}</p>
          </header>

          <figure className="caso-media">
            {p.video ? (
              <video className="video" controls muted playsInline preload="none" poster={posterOf(p.video.poster)} aria-label={`Video demo de ${p.title}`}>
                <source src={p.video.src} type="video/mp4" />
              </video>
            ) : (
              <Shots p={p} eager sizes="(max-width: 820px) 92vw, 720px" />
            )}
            {p.video?.description && <figcaption className="vcap">{p.video.description}</figcaption>}
          </figure>

          {p.video && <Shots p={p} sizes="(max-width: 820px) 92vw, 360px" />}

          <div className="caso-meta">
            <p className="mono">{stack ? 'Stack' : 'Equipo y enfoque'}</p>
            <p>{(stack ?? p.chips.map((c) => c.replace(/^@\w+:/, ''))).join(' · ')}</p>
            {(p.demoUrl || p.repoUrl) && (
              <p className="hoja-links">
                {p.demoUrl && <a className="enlace" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Demo (datos ficticios)</a>}
                {p.repoUrl && <a className="enlace" href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código</a>}
              </p>
            )}
          </div>

          {p.flow.length > 0 && (
            <div className="caso-flujo">
              <p className="mono">Resumen</p>
              <ol>
                {p.flow.map(([a, b]) => <li key={a}><b>{a}</b> · {b}</li>)}
              </ol>
            </div>
          )}

          <div className="caso-secciones">
            {p.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                {s.text && <p>{s.text}</p>}
                {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
              </section>
            ))}
          </div>
        </article>

        <nav className="caso-mas" aria-label="Más proyectos">
          {prev ? <Link className="enlace" href={projectPath(prev.id)}>Anterior · {prev.title}</Link> : <span />}
          <Link className="enlace" href="/#proyectos">Todos los proyectos</Link>
          {next ? <Link className="enlace" href={projectPath(next.id)}>{next.title} · Siguiente</Link> : <span />}
        </nav>
      </div>
      <Lightbox />
    </main>
  )
}
