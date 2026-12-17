'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export function ProjectClose() {
  const router = useRouter()

  const handleClose = useCallback(() => {
    // Check if referrer is same origin and comes from /
    if (typeof document !== 'undefined') {
      const ref = document.referrer
      const isSameOrigin = ref.startsWith(window.location.origin)
      const path = ref.replace(window.location.origin, '')
      if (isSameOrigin && (path === '/' || path === '/#proyectos')) {
        router.back()
        return
      }
    }
    router.push('/#proyectos')
  }, [router])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleClose])

  return (
    <button
      type="button"
      onClick={handleClose}
      aria-label="Volver a proyectos"
      className="project-close-btn hairline"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  )
}
