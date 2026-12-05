'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

export type SlideMeta = { n: string; id: string; corto: string }

function calm() {
  return document.documentElement.classList.contains('calma') || matchMedia('(prefers-reduced-motion: reduce)').matches
}

function Rodillo({ valor }: { valor: string }) {
  return (
    <span className="rodillos" aria-hidden="true">
      {valor.split('').map((d, i) => (
        <span className="rodillo" key={i}>
          <span className="rodillo-col" style={{ transform: `translateY(calc(${d} * -1lh))` }}>
            {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  )
}

/** Carrusel horizontal de las cuatro hojas. El contenido de cada hoja llega como children del servidor. */
export function CarruselProyectos({ items, children }: { items: readonly SlideMeta[]; children: ReactNode }) {
  const pista = useRef<HTMLDivElement>(null)
  const [activo, setActivo] = useState(0)
  const total = items.length

  const irA = useCallback((index: number) => {
    const pistaEl = pista.current
    if (!pistaEl) return
    const slide = pistaEl.querySelectorAll<HTMLElement>('.car-slide')[index]
    if (!slide) return
    slide.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', inline: 'start', block: 'nearest' })
  }, [])

  useEffect(() => {
    const pistaEl = pista.current
    if (!pistaEl) return
    const slides = [...pistaEl.querySelectorAll<HTMLElement>('.car-slide')]
    const marcar = (i: number) => {
      setActivo(i)
      slides.forEach((s, k) => s.classList.toggle('activa', k === i))
      const n = slides[i]?.dataset.n
      if (!n) return
      document.querySelectorAll<HTMLElement>('[data-indice]').forEach((a) => {
        const id = a.dataset.indice || ''
        if (!['01', '02', '03', '04'].includes(id)) return
        const on = id === n
        a.classList.toggle('activo', on)
        if (on) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      })
    }
    if (!('IntersectionObserver' in window)) {
      marcar(0)
      return
    }
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting && e.intersectionRatio >= 0.6).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (!visible) return
      const i = slides.indexOf(visible.target as HTMLElement)
      if (i >= 0) marcar(i)
    }, { root: pistaEl, threshold: 0.6 })
    slides.forEach((s) => io.observe(s))
    const abrirHash = () => {
      const id = location.hash.replace('#', '')
      const i = slides.findIndex((s) => s.id === id)
      if (i >= 0) irA(i)
    }
    abrirHash()
    window.addEventListener('hashchange', abrirHash)
    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', abrirHash)
    }
  }, [irA])

  function teclado(e: React.KeyboardEvent) {
    if (e.key === 'ArrowRight') { e.preventDefault(); irA(Math.min(total - 1, activo + 1)) }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); irA(Math.max(0, activo - 1)) }
    else if (e.key === 'Home') { e.preventDefault(); irA(0) }
    else if (e.key === 'End') { e.preventDefault(); irA(total - 1) }
  }

  const n = items[activo]?.n ?? '01'
  return (
    <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label="Proyectos">
      <div className="car-barra">
        <ol className="car-indice">
          {items.map((item, i) => (
            <li key={item.id}>
              <button type="button" data-i={i} aria-current={i === activo ? 'true' : undefined} onClick={() => irA(i)}>
                <span className="n">{item.n}</span>
                <span className="t">{item.corto}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="car-ctrl">
          <span className="car-cont" aria-live="polite">
            <span className="sr-only">{n} / 04</span>
            <Rodillo valor={n} />
            <span aria-hidden="true"> / 04</span>
          </span>
          <button type="button" className="car-flecha" aria-label="Proyecto anterior" disabled={activo === 0} onClick={() => irA(activo - 1)}>←</button>
          <button type="button" className="car-flecha" aria-label="Proyecto siguiente" disabled={activo === total - 1} onClick={() => irA(activo + 1)}>→</button>
        </div>
      </div>
      <div className="car-pista" ref={pista} tabIndex={0} aria-label="Proyectos, usa las flechas del teclado" onKeyDown={teclado}>
        {children}
      </div>
    </div>
  )
}
