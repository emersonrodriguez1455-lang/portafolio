'use client'

import { useEffect, useRef, useState } from 'react'

const PDF = '/cv/emerson-sontay-cv.pdf'
const PAGES = ['/cv/cv-preview-page-1.png']

/**
 * Visor del CV: intercepta los enlaces a /cv/*.pdf y muestra las páginas como imágenes nítidas
 * (Android no dibuja PDFs dentro de iframes), con Descargar PDF y abrir en pestaña nueva.
 */
export function CvViewer() {
  const ref = useRef<HTMLDialogElement>(null)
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

  return (
    <dialog ref={ref} className="cvv" aria-label="Currículum de Emerson Sontay" onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }}>
      <div className="cvv-bar">
        <span className="cvv-title">Currículum · Emerson Sontay</span>
        <a className="cvv-dl" href={PDF} download="Emerson-Sontay-CV.pdf">Descargar PDF ↓</a>
        <button type="button" className="cvv-x" onClick={() => ref.current?.close()} aria-label="Cerrar CV" autoFocus>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div className={`cvv-body${zoom ? ' is-zoom' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }}>
        {PAGES.map((src, i) => (
          <img key={src} src={src} alt={`Currículum de Emerson Sontay, página ${i + 1}`} width={1530} height={1980} decoding="async" onClick={() => setZoom((z) => !z)} draggable={false} />
        ))}
        <a className="cvv-open" href={PDF} target="_blank" rel="noopener noreferrer">Abrir PDF en nueva pestaña ↗</a>
      </div>
    </dialog>
  )
}
