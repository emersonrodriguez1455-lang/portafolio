'use client'

import { useEffect, useRef, useState } from 'react'

const PDF = '/cv/emerson-sontay-cv.pdf'
const PAGES = ['/cv/cv-preview-page-1.png']

/**
 * Visor del CV: intercepta los enlaces a /cv/*.pdf y muestra las páginas como imágenes nítidas
 * (Android no dibuja PDFs dentro de iframes), con Descargar PDF y abrir en pestaña nueva.
 * En pantallas angostas (< 1024 px) la vista inicial muestra el ancho completo de la hoja y se puede
 * ampliar con los botones +/− (o tocando la hoja); ampliada, se recorre en ambos ejes.
 */
export function CvViewer() {
  const ref = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]')
      if (!a || a.closest('dialog.cvv') || !/\/cv\/[^?#]+\.pdf(\?|#|$)/.test(a.getAttribute('href') || '')) return
      e.preventDefault()
      opener.current = a
      setZoom(false)
      ref.current?.showModal()
      document.documentElement.classList.add('lb-open')
    }
    const d = ref.current
    const onClose = () => { document.documentElement.classList.remove('lb-open'); opener.current?.focus() }
    document.addEventListener('click', onClick)
    d?.addEventListener('close', onClose)
    return () => { document.removeEventListener('click', onClick); d?.removeEventListener('close', onClose) }
  }, [])

  // Al ampliar o volver al ancho completo, regresar arriba y al borde izquierdo.
  useEffect(() => {
    const b = bodyRef.current
    if (b) { b.scrollTop = 0; b.scrollLeft = 0 }
  }, [zoom])

  return (
    <dialog ref={ref} className="cvv" aria-label="Currículum de Emerson Sontay" onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }}>
      <div className="cvv-bar">
        <span className="cvv-title">
          <span className="cvv-title-long">Currículum · Emerson Sontay</span>
          <span className="cvv-title-short" aria-hidden="true">Currículum</span>
        </span>
        <a className="cvv-dl" href={PDF} download="Emerson-Sontay-CV.pdf" aria-label="Descargar PDF">
          <span className="cvv-dl-long" aria-hidden="true">Descargar PDF ↓</span>
          <span className="cvv-dl-short" aria-hidden="true">PDF ↓</span>
        </a>
        <button type="button" className="cvv-x" onClick={() => ref.current?.close()} aria-label="Cerrar CV" autoFocus>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div ref={bodyRef} className={`cvv-body${zoom ? ' is-zoom' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }}>
        {PAGES.map((src, i) => (
          <img key={src} src={src} alt={`Currículum de Emerson Sontay, página ${i + 1}`} width={1530} height={1980} decoding="async" onClick={() => setZoom((z) => !z)} draggable={false} />
        ))}
        <p className="cvv-hint">{zoom ? 'Deslizá hacia los lados para leer · tocá la hoja para ajustar' : 'Tocá la hoja o + para ampliar'}</p>
        <a className="cvv-open" href={PDF} target="_blank" rel="noopener noreferrer">Abrir PDF en nueva pestaña ↗</a>
      </div>
      <div className="cvv-zoom" role="group" aria-label="Zoom del CV">
          <button type="button" className="cvv-zb" onClick={() => setZoom(false)} disabled={!zoom} aria-label="Alejar: ajustar al ancho" aria-pressed={!zoom}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14" /></svg>
          </button>
          <button type="button" className="cvv-zb" onClick={() => setZoom(true)} disabled={zoom} aria-label="Acercar para leer" aria-pressed={zoom}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        </div>
    </dialog>
  )
}
