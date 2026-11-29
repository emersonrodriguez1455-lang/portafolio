'use client'

import { useEffect, useRef, useState } from 'react'
import { content, site } from '@/lib/portfolio'
import { Glyph } from '@/components/icons'

const LINKS = [{ label: 'Inicio', href: '#top' }, ...content.nav]
const IDS = LINKS.map((l) => l.href.slice(1))

/** Barra de navegación con scroll-spy: una píldora desliza entre secciones. */
export function Nav() {
  const [active, setActive] = useState('top')
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  // sección activa: la que cruza la línea del 45 % del viewport (y "contacto" al llegar al final)
  useEffect(() => {
    const vis = new Map<string, boolean>()
    const pick = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atEnd) return setActive('contacto')
      const hit = IDS.filter((id) => vis.get(id))
      if (hit.length) setActive(hit[hit.length - 1])
    }
    const io = new IntersectionObserver(
      (es) => { es.forEach((e) => vis.set(e.target.id, e.isIntersecting)); pick() },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    window.addEventListener('scroll', pick, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', pick) }
  }, [])

  // posición/ancho de la píldora
  useEffect(() => {
    const measure = () => {
      const a = linksRef.current?.querySelector<HTMLElement>('a[aria-current="true"]')
      if (a) setPill({ x: a.offsetLeft, w: a.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <nav aria-label="Principal">
      <a className="logo" href="#top">Emerson<b>.</b>dev</a>
      <div className="links" ref={linksRef}>
        <span className="nav-pill" aria-hidden="true" style={pill ? { opacity: 1, width: pill.w, transform: `translateX(${pill.x}px)` } : undefined} />
        {LINKS.map((n) => {
          const on = n.href.slice(1) === active
          return (
            <a key={n.href} href={n.href} aria-current={on ? 'true' : undefined} aria-label={n.label === 'Inicio' ? 'Inicio' : undefined} className={on ? 'on' : ''}>
              {n.label === 'Inicio' ? (<><span className="t">Inicio</span><svg className="hi" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10" /></svg></>) : n.label}
            </a>
          )
        })}
      </div>
      <a className="cv" href={site.cvUrl} download aria-label="Descargar CV">{Glyph.download}<span>Descargar&nbsp;</span><span className="cvt">CV</span></a>
    </nav>
  )
}
