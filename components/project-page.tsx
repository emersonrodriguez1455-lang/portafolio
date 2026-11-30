import Link from 'next/link'
import { preload } from 'react-dom'
import type { ProjectView } from '@/lib/portfolio'
import { PROJECTS, projectPath } from '@/lib/portfolio'
import { Chip, Glyph } from '@/components/icons'
import { flowSVG } from '@/components/blueprints'
import { BackLink } from '@/components/back-link'

const REG =
  '<svg class="reg" viewBox="0 0 420 420" aria-hidden="true"><circle cx="300" cy="300" r="120"/><circle cx="300" cy="300" r="84" stroke-dasharray="4 6"/><circle cx="300" cy="300" r="48"/><path d="M300 150v300M150 300h300"/><rect x="60" y="60" width="150" height="100"/><rect x="85" y="85" width="100" height="50"/><path d="M60 190h150M60 205h110" stroke-dasharray="2 5"/></svg>'

const small = (u: string) => u.replace(/\.webp$/, '-720.webp')
const posterOf = (u: string) => u.replace(/\.jpg$/, '.webp')

function Shots({ p, eager = false, sizes }: { p: ProjectView; eager?: boolean; sizes: string }) {
  const imgs: [string, string, React.ReactNode][] = p.img.dark
    ? [['Día', p.img.light, Glyph.sun], ['Noche', p.img.dark, Glyph.moon]]
    : [['Captura', p.img.light, null]]
  return (
    <div className={`shots2${imgs.length === 1 ? ' one' : ''}`}>
      {imgs.map(([n, u, ic]) => (
        <figure key={n} className="shot pp-shot">
          <button type="button" className="zoom" data-zoom={u} data-zoom-group={p.id} data-zoom-alt={`${p.img.alt} (${n.toLowerCase()})`} aria-label={`Ampliar captura: ${n.toLowerCase()}`}>
          <img src={u} srcSet={`${small(u)} 720w, ${u} 1440w`} sizes={sizes} alt={`${p.img.alt} (${n.toLowerCase()})`} width={1440} height={900} loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchPriority: 'high' as const } : {})} />
          <span className="zoom-hint" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2M11 8v6M8 11h6" /></svg></span>
          </button>
          <figcaption className="cap">{ic}{n}</figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Página propia de un proyecto: mismo diseño del panel, pero como página que Google puede indexar. */
export function ProjectPage({ p }: { p: ProjectView }) {
  const index = PROJECTS.findIndex((x) => x.id === p.id)
  const prev = PROJECTS[index - 1]
  const next = PROJECTS[index + 1]
  const stack = p.technologies.length ? p.technologies : null
  // Lo primero que se ve (póster del video o la captura) se pide de inmediato para un LCP rápido.
  if (p.video) preload(posterOf(p.video.poster), { as: 'image', fetchPriority: 'high' })
  else preload(p.img.light, { as: 'image', fetchPriority: 'high', imageSrcSet: `${small(p.img.light)} 720w, ${p.img.light} 1440w`, imageSizes: '(max-width:820px) 92vw, 620px' })
  return (
    <main id="contenido" tabIndex={-1} className="ppage" style={{ ['--amb' as string]: p.amb.light }}>
      <div className="pp-amb" aria-hidden="true" />
      <div className="wrap">
        <div className="subnav">
        <BackLink href="/#proyectos" />
        <nav className="crumbs" aria-label="Ruta de navegación">
          <ol>
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/#proyectos">Proyectos</Link></li>
            <li aria-current="page">{p.title}</li>
          </ol>
        </nav>
        </div>

        <article className="sheet pp-sheet">
          <div className="tex"><i className="dots" /><i className="glow" /></div>
          <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: REG }} />
          <div className="sh-in">
            <header className="sh-top">
              <div>
                <div className="idx">// proyecto {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</div>
                <span className={`pill${p.live ? ' live' : ''}`}>{p.status}</span>
                <h1 className="pp-h">{p.title}</h1>
              </div>
            </header>

            <div className="sh-row">
              <figure className="frame">
                {p.video ? (
                  <video className="vidreal" controls muted playsInline preload="none" poster={posterOf(p.video.poster)} aria-label={`Video demo de ${p.title}`}>
                    <source src={p.video.src} type="video/mp4" />
                  </video>
                ) : (
                  <div className="vid shotsv"><Shots p={p} eager sizes={p.img.dark ? '(max-width:820px) 46vw, 310px' : '(max-width:820px) 92vw, 620px'} /></div>
                )}
                {p.video?.description && <figcaption className="vcap">{p.video.description}</figcaption>}
              </figure>
              <div className="flow">
                <div className="fl"><span>// flujo del sistema</span><em>resumen</em></div>
                <div dangerouslySetInnerHTML={{ __html: flowSVG(p.flow) }} />
              </div>
            </div>

            <div className="sh-row">
              <div className="sh-left">
                <p>{p.summary}</p>
                <div className="lbl">{stack ? 'Stack' : 'Equipo y enfoque'}</div>
                <div className="chips">{(stack ?? p.chips).map((c) => <Chip key={c} name={c} />)}</div>
                {(p.demoUrl || p.repoUrl) && (
                  <div className="btns">
                    {p.demoUrl && <a className="b main" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Ver demo {Glyph.up}</a>}
                    {p.repoUrl && <a className={`b${p.demoUrl ? '' : ' main'}`} href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código {Glyph.code}</a>}
                  </div>
                )}
                {p.demoUrl && <div className="sh-note">Demo con datos ficticios · se abre en otra pestaña</div>}
              </div>
              {p.video && (
                <div className="sh-right"><div className="lbl">{p.img.dark ? 'Día / noche' : 'Captura'}</div><Shots p={p} sizes={p.img.dark ? '(max-width:820px) 46vw, 200px' : '(max-width:820px) 92vw, 400px'} /></div>
              )}
            </div>

            <div className="case">
              {p.sections.map((s) => (
                <section key={s.title} className={`cs${s.title === 'Mi rol' ? ' mine' : ''}`}>
                  <h2>{s.title}</h2>
                  {s.text && <p>{s.text}</p>}
                  {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                </section>
              ))}
            </div>
          </div>
        </article>

        <nav className="pp-more" aria-label="Más proyectos">
          {prev ? (
            <Link className="pp-nx" href={projectPath(prev.id)}><span className="k">{Glyph.prev} Anterior</span><b>{prev.title}</b></Link>
          ) : <span />}
          <Link className="pp-all" href="/#proyectos">Todos los proyectos</Link>
          {next ? (
            <Link className="pp-nx r" href={projectPath(next.id)}><span className="k">Siguiente {Glyph.next}</span><b>{next.title}</b></Link>
          ) : <span />}
        </nav>
      </div>
    </main>
  )
}
