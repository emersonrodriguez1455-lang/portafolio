'use client'

import { RefObject, useLayoutEffect, useRef } from 'react'

/**
 * Indicador deslizante: una sola pastilla detrás de los botones que VIAJA hasta el activo.
 * Mide offsetLeft/offsetTop/offsetWidth/offsetHeight del elemento que cumple `selector`
 * y lo sigue con transform + width (recalcula con ResizeObserver y resize).
 */
export function useSlidePill(box: RefObject<HTMLElement | null>, selector: string, dep: unknown, persistKey?: string) {
  const pill = useRef<HTMLSpanElement>(null)
  const ready = useRef(false)
  useLayoutEffect(() => {
    const c = box.current, p = pill.current
    if (!c || !p) return
    let placed = ready.current
    const place = (animate: boolean) => {
      const el = c.querySelector<HTMLElement>(selector)
      if (!el) { p.style.opacity = '0'; return }
      // Solo saltar sin animación en la primera colocación o si cambió el tamaño del mismo botón;
      // si cambió el botón activo, dejar que la pastilla viaje con la transición CSS.
      const jump = !animate && !placed
      if (jump) p.style.transition = 'none'
      placed = true
      p.style.opacity = '1'
      p.style.width = `${el.offsetWidth}px`
      p.style.height = `${el.offsetHeight}px`
      p.style.transform = `translate3d(${el.offsetLeft}px, ${el.offsetTop}px, 0)`
      if (jump) { void p.offsetWidth; p.style.transition = '' }
    }
    // Si la barra se vuelve a montar al navegar (detalle de proyecto), arrancar desde la posición anterior guardada.
    let restored = false
    if (!ready.current && persistKey) {
      try {
        const prev = sessionStorage.getItem(persistKey)
        const el = c.querySelector<HTMLElement>(selector)
        if (prev && el) {
          let [x, y, w, h] = prev.split(',').map(Number)
          if ([x, y, w, h].every(Number.isFinite) && (Math.abs(x - el.offsetLeft) > 1 || Math.abs(w - el.offsetWidth) > 1)) {
            // Si el botón anterior quedó lejos (fuera de vista tras centrar la tira), arrancar cerca del destino: viaje corto.
            const dist = x - el.offsetLeft
            const far = Math.abs(dist) > 220
            if (far) { x = el.offsetLeft + Math.sign(dist) * 56; w = el.offsetWidth }
            p.style.transition = 'none'
            if (far) p.style.transitionDuration = '260ms'
            p.style.opacity = '1'
            p.style.width = `${w}px`; p.style.height = `${h}px`
            p.style.transform = `translate3d(${x}px, ${y}px, 0)`
            if (far) window.setTimeout(() => { p.style.transitionDuration = '' }, 420)
            void p.offsetWidth
            p.style.transition = ''
            restored = true
          }
        }
      } catch {}
    }
    if (restored) {
      placed = true
      ready.current = true
      requestAnimationFrame(() => requestAnimationFrame(() => place(true)))
    } else {
      place(ready.current)
      ready.current = true
    }
    const save = () => {
      if (!persistKey) return
      const el = c.querySelector<HTMLElement>(selector)
      if (!el) return
      try { sessionStorage.setItem(persistKey, [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight].join(',')) } catch {}
    }
    const ro = new ResizeObserver(() => place(false))
    ro.observe(c)
    c.querySelectorAll<HTMLElement>('a, button').forEach((b) => ro.observe(b))
    const onR = () => place(false)
    window.addEventListener('resize', onR)
    return () => { save(); ro.disconnect(); window.removeEventListener('resize', onR) }
  }, [box, selector, dep, persistKey])
  return pill
}

export function SlidePill({ pillRef, kind }: { pillRef: RefObject<HTMLSpanElement | null>; kind: 'tab' | 'dock' }) {
  return <span ref={pillRef} className={`slide-pill slide-pill-${kind}`} aria-hidden="true" />
}
