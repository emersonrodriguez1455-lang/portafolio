'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Un solo IntersectionObserver para los revelados (E1–E5) y el índice (E6).
 * Agrega `.visto` una vez y deja de observar ese elemento.
 * Los pliegos se siguen observando para marcar el número activo.
 */
export function Motion() {
  const path = usePathname()

  useEffect(() => {
    const reveals = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    const pliegos = [...document.querySelectorAll<HTMLElement>('[data-pliego]')]
    const links = [...document.querySelectorAll<HTMLElement>('[data-indice]')]

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('visto', 'quieto'))
      return
    }

    const ratios = new Map<string, number>()
    const paint = () => {
      let best = ''
      let max = 0
      let strict = ''
      let maxStrict = 0
      ratios.forEach((v, k) => {
        if (v > max) { max = v; best = k }
        if (v >= 0.5 && v >= maxStrict) { maxStrict = v; strict = k }
      })
      let id = strict || best
      if (id === 'proyectos') {
        const n = document.querySelector<HTMLElement>('.car-slide.activa')?.dataset.n
        if (n) id = n
      }
      if (!id) return
      for (const a of links) {
        const on = a.dataset.indice === id
        a.classList.toggle('activo', on)
        if (on) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      }
    }

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        if (el.dataset.pliego) {
          ratios.set(el.dataset.pliego, entry.isIntersecting ? entry.intersectionRatio : 0)
          paint()
          continue
        }
        if (!entry.isIntersecting) continue
        el.classList.add('visto')
        io.unobserve(el)
        const done = (ev: Event) => {
          if (ev.target !== el) return
          el.classList.add('quieto')
          el.removeEventListener('transitionend', done)
        }
        el.addEventListener('transitionend', done)
        window.setTimeout(() => el.classList.add('quieto'), 1700)
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: [0.15, 0.5] })

    reveals.forEach((el) => io.observe(el))
    pliegos.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [path])

  return null
}
