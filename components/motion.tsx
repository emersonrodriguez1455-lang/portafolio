'use client'

import { useEffect } from 'react'

/**
 * Movimiento sutil para elementos al entrar en viewport:
 * - Solo transform + opacity.
 * - Con "reducir movimiento" no se anima nada.
 */
const SEL = '.section, .window, .row, .mathias-row, .contact-block, .blog-entry'

export function Motion() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...document.querySelectorAll<HTMLElement>(SEL)].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.95
    )
    if (!('IntersectionObserver' in window) || !els.length) return

    els.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(12px)'
      el.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target as HTMLElement
          el.style.opacity = '1'
          el.style.transform = 'none'
          io.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.05 }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return null
}
