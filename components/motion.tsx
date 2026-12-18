'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Revelado suave y escalonado al hacer scroll (IntersectionObserver, una sola vez por elemento).
 * Solo opacity + transform. Con "reducir movimiento" no se oculta ni anima nada.
 */
const GROUPS = [
  '.section > *',
  '.case-steps > .case-step',
  '.phone-row > .phone-item',
  '.mobile-showcase > *',
  '.case-study > *',
  '.project-column main > section',
  '.project-detail-grid',
].join(', ')

export function Motion() {
  const pathname = usePathname()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll<HTMLElement>(GROUPS)].filter((el) => {
      if (el.closest('.showcase') || el.closest('dialog')) return false
      if (el.classList.contains('reveal') || el.classList.contains('is-revealed')) return false
      // En el detalle, la cabecera y lo primero ya entran con la animación de apertura.
      return el.getBoundingClientRect().top > window.innerHeight * 0.92
    })
    if (!els.length) return
    els.forEach((el) => {
      const parent = el.parentElement
      const sibs = parent ? [...parent.children].filter((c) => els.includes(c as HTMLElement)) : [el]
      const idx = Math.max(0, sibs.indexOf(el))
      el.style.setProperty('--rd', `${Math.min(idx, 5) * 55}ms`)
      el.classList.add('reveal')
    })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target as HTMLElement
          el.classList.add('is-revealed')
          io.unobserve(el)
          window.setTimeout(() => { el.classList.remove('reveal', 'is-revealed'); el.style.removeProperty('--rd') }, 1200)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      els.forEach((el) => { el.classList.remove('reveal', 'is-revealed'); el.style.removeProperty('--rd') })
    }
  }, [pathname])
  return null
}
