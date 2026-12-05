'use client'

import { useEffect, useRef } from 'react'
import content from '@/content/content.json'
import { PLIEGOS } from '@/lib/pliegos'
import { Pausar } from '@/components/pausar'

/** Hoja a pantalla completa. Atrapa el foco y se cierra con Esc. Sin JS, <details> igual abre los enlaces. */
export function IndiceMovil({ home }: { home: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const foco = () => [...el.querySelectorAll<HTMLElement>('a, button, summary')].filter((n) => n.tabIndex !== -1)

    const onToggle = () => {
      document.documentElement.classList.toggle('indice-abierto', el.open)
      if (!el.open) return
      const primero = foco().find((n) => n.tagName !== 'SUMMARY')
      primero?.focus()
    }

    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return
      if (e.key === 'Escape') {
        e.preventDefault()
        el.open = false
        el.querySelector('summary')?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const nodes = foco()
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }

    el.addEventListener('toggle', onToggle)
    document.addEventListener('keydown', onKey)
    return () => {
      el.removeEventListener('toggle', onToggle)
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('indice-abierto')
    }
  }, [])

  const href = (hash: string) => (home ? hash : `/${hash}`)

  return (
    <details ref={ref} className="indice-movil">
      <summary>Índice</summary>
      <div className="indice-hoja" role="dialog" aria-modal="true" aria-label="Índice">
        <ol>
          {PLIEGOS.map((p) => (
            <li key={p.n}>
              <a href={href(p.href)} aria-label={`Pliego ${p.n}`} onClick={() => { if (ref.current) ref.current.open = false }}>
                <span className="mono">{p.n}</span>
              </a>
            </li>
          ))}
        </ol>
        <nav className="indice-links" aria-label="Secciones">
          {content.nav.map((l) => (
            <a key={l.href} href={href(l.href)} onClick={() => { if (ref.current) ref.current.open = false }}>{l.label}</a>
          ))}
          <a className="btn btn-sec" href={content.site.cvUrl}>CV</a>
          <Pausar />
        </nav>
      </div>
    </details>
  )
}
