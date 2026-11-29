'use client'

import { useEffect } from 'react'

/** Pausa animaciones que no se ven. No cambia el diseño. */
export function RuntimeOpt() {
  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) return
    const io = new IntersectionObserver(
      ([e]) => document.documentElement.classList.toggle('off-hero', !e.isIntersecting),
      { rootMargin: '80px' },
    )
    io.observe(hero)
    return () => { io.disconnect(); document.documentElement.classList.remove('off-hero') }
  }, [])
  return null
}
