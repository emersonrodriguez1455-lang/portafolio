'use client'

import { useEffect, useRef, useState } from 'react'
import type { ProjectView } from '@/lib/portfolio'
import { PROJECTS } from '@/lib/portfolio'
import { Chip, Glyph } from '@/components/icons'
import { flowSVG } from '@/components/blueprints'

const REG =
  '<svg class="reg" viewBox="0 0 420 420" aria-hidden="true"><circle cx="300" cy="300" r="120"/><circle cx="300" cy="300" r="84" stroke-dasharray="4 6"/><circle cx="300" cy="300" r="48"/><path d="M300 150v300M150 300h300"/><rect x="60" y="60" width="150" height="100"/><rect x="85" y="85" width="100" height="50"/><path d="M60 190h150M60 205h110" stroke-dasharray="2 5"/></svg>'

function Shots({ p }: { p: ProjectView }) {
  const imgs: [string, string, React.ReactNode][] = p.img.dark
    ? [['Día', p.img.light, Glyph.sun], ['Noche', p.img.dark, Glyph.moon]]
    : [['Captura', p.img.light, null]]
  return (
    <div className={`shots2${imgs.length === 1 ? ' one' : ''}`}>
      {imgs.map(([n, u, ic]) => (
        <div key={n} className="shot" role="img" aria-label={`${p.img.alt} (${n.toLowerCase()})`} style={{ backgroundImage: `url('${u}')` }}>
          <span className="cap">{ic}{n}</span>
        </div>
      ))}
    </div>
  )
}

/** Panel expandido de un proyecto: video real (si existe), flujo, enlaces y el caso completo. Esc o la X lo cierran. */
export function ProjectPanel({ project, index, onClose }: { project: ProjectView | null; index: number; onClose: () => void }) {
  const [shown, setShown] = useState<ProjectView | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<Element | null>(null)
  const inRef = useRef<HTMLDivElement>(null)
  const on = !!project

  useEffect(() => {
    if (project) {
      setShown(project)
      lastFocus.current = document.activeElement
      document.body.classList.add('lock')
      if (inRef.current) inRef.current.scrollTop = 0
      const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60)
      const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }
      document.addEventListener('keydown', key, true)
      return () => { clearTimeout(t); document.removeEventListener('keydown', key, true) }
    }
    document.body.classList.remove('lock')
    inRef.current?.querySelectorAll('video').forEach((v) => v.pause())
    ;(lastFocus.current as HTMLElement | null)?.focus?.({ preventScroll: true })
  }, [project, onClose])

  const p = project ?? shown
  return (
    <div className={`ov${on ? ' on' : ''}`} role="dialog" aria-modal="true" aria-labelledby="sh-title" aria-hidden={!on} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="halo" />
      <div className="sheet">
        <div className="tex"><i className="dots" /><i className="glow" /></div>
        <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: REG }} />
        <button ref={closeRef} type="button" className="sh-close" aria-label="Cerrar proyecto" onClick={onClose}>{Glyph.x}</button>
        {p && (
          <div className="sh-in" ref={inRef} key={p.id}>
            <div className="sh-top">
              <div>
                <div className="idx">// proyecto {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</div>
                <span className={`pill${p.live ? ' live' : ''}`}>{p.status}</span>
                <h3 id="sh-title">{p.title}</h3>
              </div>
            </div>

            <div className="sh-row">
              <figure className="frame">
                {p.video ? (
                  on ? (
                    <video className="vidreal" controls muted playsInline preload="none" poster={p.video.poster} aria-label={`Video demo de ${p.title}`}>
                      <source src={p.video.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img className="vidreal" src={p.video.poster} alt="" width={1280} height={720} decoding="async" />
                  )
                ) : (
                  <div className="vid shotsv"><Shots p={p} /></div>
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
                <div className="lbl">Stack</div>
                <div className="chips">{p.chips.map((c) => <Chip key={c} name={c} />)}</div>
                {(p.demoUrl || p.repoUrl) && (
                  <div className="btns">
                    {p.demoUrl && <a className="b main" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Ver demo {Glyph.up}</a>}
                    {p.repoUrl && <a className={`b${p.demoUrl ? '' : ' main'}`} href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código {Glyph.code}</a>}
                  </div>
                )}
                {p.demoUrl && <div className="sh-note">Demo con datos ficticios · se abre en otra pestaña</div>}
              </div>
              {p.video && (
                <div className="sh-right"><div className="lbl">{p.img.dark ? 'Día / noche' : 'Captura'}</div><Shots p={p} /></div>
              )}
            </div>

            <div className="case">
              {p.sections.map((s) => (
                <section key={s.title} className={`cs${s.title === 'Mi rol' ? ' mine' : ''}`}>
                  <h4>{s.title}</h4>
                  {s.text && <p>{s.text}</p>}
                  {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
