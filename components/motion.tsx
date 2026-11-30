'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Movimiento al bajar ("elevador"): los bloques que están debajo del primer pantallazo
 * suben 24 px y aparecen con la curva "emphasized decelerate" de Material 3.
 * - Solo transform + opacity (compositor, sin layout).
 * - Lo que ya se ve al cargar no se toca (no afecta LCP ni CLS).
 * - Con "reducir movimiento" no se anima nada.
 * - Al tocar un enlace del nav, el encabezado de la sección destino hace un pequeño "llegó".
 */
const SEL = [
  '.sec .head', '.contact .ccw', '.bento > .tile', '.also', '.ab-card', '.gw', '.lead', '.ai', '.fcard',
  '.edu .lbl2', '.stage3d', '.flat3d', '.pp-sheet .sh-row', '.case .cs', '.pp-more', '.bl-card', '.prose > *',
  '.post-by', '.bl-more .pp-nx',
].join(',')

export function Motion() {
  const path = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const vh = window.innerHeight
    const els = [...document.querySelectorAll<HTMLElement>(SEL)].filter((el) => el.getBoundingClientRect().top > vh * 0.92)
    if (!('IntersectionObserver' in window) || !els.length) return
    // escalonado entre hermanos (máx. 6 pasos, 55 ms cada uno)
    const seen = new Map<Element, number>()
    els.forEach((el) => {
      const p = el.parentElement!
      const i = seen.get(p) ?? 0
      seen.set(p, i + 1)
      el.style.setProperty('--rv-i', String(Math.min(i, 6)))
      el.setAttribute('data-rv', '')
    })
    root.classList.add('mo')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return
        const el = e.target as HTMLElement
        el.classList.add('in')
        io.unobserve(el)
        // al terminar se quita el atributo: el elemento vuelve a su estado normal (sin capa extra)
        const end = (t: TransitionEvent) => {
          if (t.target !== el || t.propertyName !== 'transform') return
          el.removeEventListener('transitionend', end)
          el.removeAttribute('data-rv'); el.classList.remove('in'); el.style.removeProperty('--rv-i')
        }
        el.addEventListener('transitionend', end)
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    els.forEach((el) => io.observe(el))

    // "llegó": al ir a una sección desde el nav, su encabezado sube un poco al terminar el scroll
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a) return
      const sec = document.getElementById(a.getAttribute('href')!.slice(1))
      const head = sec?.querySelector<HTMLElement>('.head, .cc, .hero-grid')
      if (!head) return
      const play = () => { head.classList.remove('arrive'); void head.offsetWidth; head.classList.add('arrive') }
      let done = false
      const fire = () => { if (done) return; done = true; play() }
      window.addEventListener('scrollend', fire, { once: true })
      window.setTimeout(fire, 1100)
    }
    document.addEventListener('click', onClick)
    return () => { io.disconnect(); document.removeEventListener('click', onClick) }
  }, [path])
  return null
}
