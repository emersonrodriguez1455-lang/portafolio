'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Item = { src: string; alt: string }

/**
 * Visor de imágenes (patrón Dialog modal de WAI-ARIA, con <dialog> nativo):
 * se abre con cualquier botón [data-zoom] de la página; cierra con X, Esc, clic fuera
 * o deslizando hacia abajo; ← → y deslizar a los lados cambian de imagen.
 * El foco vuelve al botón que lo abrió.
 */
export function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [items, setItems] = useState<Item[]>([])
  const [i, setI] = useState(0)
  const [closing, setClosing] = useState(false)

  const close = useCallback(() => {
    const d = ref.current
    if (!d?.open) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { d.close(); return }
    setClosing(true)
    window.setTimeout(() => { d.close(); setClosing(false) }, 160)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-zoom]')
      if (!b) return
      e.preventDefault()
      const group = b.dataset.zoomGroup
      const all = [...document.querySelectorAll<HTMLElement>(group ? `[data-zoom-group="${group}"]` : '[data-zoom]')]
      setItems(all.map((x) => ({ src: x.dataset.zoom!, alt: x.dataset.zoomAlt || '' })))
      setI(Math.max(0, all.indexOf(b)))
      opener.current = b
      ref.current?.showModal()
      document.documentElement.classList.add('lb-open')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    const d = ref.current
    if (!d) return
    const onClose = () => { document.documentElement.classList.remove('lb-open'); opener.current?.focus() }
    const onCancel = (e: Event) => { e.preventDefault(); close() }
    d.addEventListener('close', onClose)
    d.addEventListener('cancel', onCancel)
    return () => { d.removeEventListener('close', onClose); d.removeEventListener('cancel', onCancel) }
  }, [close])

  const n = items.length
  const step = (s: number) => n > 1 && setI((v) => (v + s + n) % n)
  const cur = items[i]

  return (
    <dialog
      ref={ref}
      className={`lb${closing ? ' closing' : ''}`}
      aria-label={cur ? `Imagen ampliada: ${cur.alt}` : 'Imagen ampliada'}
      onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('lb-stage')) close() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      onTouchStart={(e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY } }}
      onTouchEnd={(e) => {
        const s = touch.current; touch.current = null
        if (!s) return
        const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
        else if (dy > 80) close()
      }}
    >
      <div className="lb-stage">
        {cur && <img key={cur.src} src={cur.src} alt={cur.alt} decoding="async" />}
      </div>
      <div className="lb-bar">
        <span className="lb-cap">{cur?.alt}{n > 1 && <b> · {i + 1} / {n}</b>}</span>
        {n > 1 && (
          <>
            <button type="button" className="lb-btn" onClick={() => step(-1)} aria-label="Imagen anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
            <button type="button" className="lb-btn" onClick={() => step(1)} aria-label="Imagen siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
          </>
        )}
        <button type="button" className="lb-btn lb-x" onClick={close} aria-label="Cerrar imagen" autoFocus><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>
    </dialog>
  )
}
