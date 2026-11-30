'use client'

import { useRouter } from 'next/navigation'

/** Flecha "Volver": regresa a la página anterior si vino de este sitio; si no, va a `href`. */
export function BackLink({ href, label = 'Volver' }: { href: string; label?: string }) {
  const router = useRouter()
  return (
    <a
      className="back"
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        let same = false
        try { same = !!document.referrer && new URL(document.referrer).origin === location.origin } catch {}
        if (same && history.length > 1) { e.preventDefault(); router.back() }
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
      <span>{label}</span>
    </a>
  )
}
