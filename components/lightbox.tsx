'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Item = { src: string; alt: string; cap: string }

const visibleImg = (el: HTMLElement): HTMLImageElement | null => {
  if (el instanceof HTMLImageElement) return el
  const imgs = [...el.querySelectorAll('img')]
  return imgs.find((im) => im.getClientRects().length > 0 && getComputedStyle(im).visibility !== 'hidden') || imgs[0] || null
}

/**
 * Visor de imágenes a pantalla completa: se abre con cualquier [data-zoom].
 * Cierra con ✕, Esc o tocando el fondo; ← → cambian de imagen; + / − o doble toque
 * alternan 1x y 2x con desplazamiento por scroll/arrastre. Sin librerías.
 */
export function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const lastTap = useRef(0)
  const drag = useRef<{ x: number; y: number; l: number; t: number } | null>(null)
  const [items, setItems] = useState<Item[]>([])
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)

  const close = useCallback(() => { ref.current?.close() }, [])

  const openFrom = useCallback((b: HTMLElement) => {
    const group = b.dataset.zoomGroup
    const all = [...document.querySelectorAll<HTMLElement>(group ? `[data-zoom-group="${group}"]` : '[data-zoom]')]
      .filter((x) => x.getClientRects().length > 0 || x === b)
    setItems(all.map((x) => {
      const im = visibleImg(x)
      return { src: im?.currentSrc || im?.src || '', alt: im?.alt || '', cap: x.dataset.zoomCap || im?.alt || '' }
    }))
    setI(Math.max(0, all.indexOf(b)))
    setZoom(false)
    opener.current = b
    ref.current?.showModal()
    document.documentElement.classList.add('lb-open')
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-zoom]')
      if (!b) return
      e.preventDefault()
      openFrom(b)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      const b = (e.target as HTMLElement).closest?.<HTMLElement>('[data-zoom]')
      if (!b) return
      e.preventDefault()
      openFrom(b)
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey) }
  }, [openFrom])

  useEffect(() => {
    const d = ref.current
    if (!d) return
    const onClose = () => { document.documentElement.classList.remove('lb-open'); setZoom(false); opener.current?.focus() }
    d.addEventListener('close', onClose)
    return () => d.removeEventListener('close', onClose)
  }, [])

  const n = items.length
  const step = (s: number) => { if (n > 1) { setI((v) => (v + s + n) % n); setZoom(false) } }
  const cur = items[i]

  // Al ampliar, centra la vista en la imagen
  useEffect(() => {
    const st = stage.current
    if (!st) return
    requestAnimationFrame(() => {
      st.scrollLeft = (st.scrollWidth - st.clientWidth) / 2
      st.scrollTop = (st.scrollHeight - st.clientHeight) / 2
    })
  }, [zoom, i])

  return (
    <dialog
      ref={ref}
      className={`lb${zoom ? ' is-zoom' : ''}`}
      aria-label={cur ? `Imagen ampliada: ${cur.alt}` : 'Imagen ampliada'}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="lb-tools">
        <button type="button" className="lb-btn" onClick={() => setZoom(false)} disabled={!zoom} aria-label="Alejar">−</button>
        <button type="button" className="lb-btn" onClick={() => setZoom(true)} disabled={zoom} aria-label="Acercar">+</button>
        {n > 1 && (
          <>
            <button type="button" className="lb-btn" onClick={() => step(-1)} aria-label="Imagen anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
            <button type="button" className="lb-btn" onClick={() => step(1)} aria-label="Imagen siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
          </>
        )}
        <button type="button" className="lb-btn lb-x" onClick={close} aria-label="Cerrar imagen" autoFocus><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
      </div>
      <div
        ref={stage}
        className="lb-stage"
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
        onDoubleClick={() => setZoom((z) => !z)}
        onTouchStart={(e) => {
          const t = e.touches[0]
          touch.current = { x: t.clientX, y: t.clientY }
        }}
        onTouchEnd={(e) => {
          const s = touch.current; touch.current = null
          if (!s) return
          const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y
          const moved = Math.abs(dx) > 12 || Math.abs(dy) > 12
          if (!moved) {
            const now = Date.now()
            if (now - lastTap.current < 320) { setZoom((z) => !z); lastTap.current = 0 }
            else lastTap.current = now
            return
          }
          if (zoom) return
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
          else if (dy > 80) close()
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !zoom) return
          const st = stage.current!
          drag.current = { x: e.clientX, y: e.clientY, l: st.scrollLeft, t: st.scrollTop }
        }}
        onPointerMove={(e) => {
          const d = drag.current, st = stage.current
          if (!d || !st) return
          st.scrollLeft = d.l - (e.clientX - d.x)
          st.scrollTop = d.t - (e.clientY - d.y)
        }}
        onPointerUp={() => { drag.current = null }}
        onPointerLeave={() => { drag.current = null }}
      >
        {cur && (
          <img
            key={cur.src}
            src={cur.src}
            alt={cur.alt}
            decoding="async"
            draggable={false}
            className={zoom ? 'lb-img is-zoom' : 'lb-img'}
          />
        )}
      </div>
      {cur && (cur.cap || n > 1) && (
        <p className="lb-cap">{cur.cap}{n > 1 && <b>{cur.cap ? ' · ' : ''}{i + 1} / {n}</b>}</p>
      )}
    </dialog>
  )
}
