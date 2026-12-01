'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { content, site } from '@/lib/portfolio'
import { Glyph } from '@/components/icons'

const LINKS = [{ label: 'Inicio', href: '#top' }, ...content.nav]
const IDS = LINKS.map((l) => l.href.slice(1))
// Enlaces a páginas propias (no secciones del inicio).
const PAGES: { label: string; href: string; id: string }[] = [{ label: 'Blog', href: '/blog', id: 'blog' }]

const I = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const TAB_ICON: Record<string, React.ReactNode> = {
  top: <svg viewBox="0 0 24 24" {...I}><path d="M4 11 12 4l8 7" /><path d="M6 9.5V20h12V9.5" /></svg>,
  proyectos: <svg viewBox="0 0 24 24" {...I}><rect x="3" y="4" width="18" height="12" rx="2.5" /><path d="M8 20h8M12 16v4" /></svg>,
  'sobre-mi': <svg viewBox="0 0 24 24" {...I}><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c.6-3.8 3.7-6 7.5-6s6.9 2.2 7.5 6" /></svg>,
  habilidades: <svg viewBox="0 0 24 24" {...I}><path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5l-3 14" /></svg>,
  blog: <svg viewBox="0 0 24 24" {...I}><path d="M5 4.5h10.5L19 8v11.5H5z" /><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4.5" /></svg>,
  contacto: <svg viewBox="0 0 24 24" {...I}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m3.5 8 8.5 5.5L20.5 8" /></svg>,
  more: <svg viewBox="0 0 24 24" {...I}><circle cx="5.5" cy="12" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="18.5" cy="12" r="1.3" /></svg>,
  github: <svg viewBox="0 0 24 24" {...I}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" {...I}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17M8 7.2v.1M12 17v-3.8c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.7V17M12 10.5V17" /></svg>,
}
// Barra móvil: 4 secciones + "Más" (Inicio, Blog, CV y redes) para que no se amontone.
const TABS = content.nav.map((n) => ({ ...n, id: n.href.slice(1) }))

/** Marca inventada: monograma "E" de líneas tipo código en una baldosa de vidrio, con cursor ámbar. */
function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path className="mk-e" d="M20 9h-8v14h8M12 16h6" />
        <rect className="mk-cur" x="22.6" y="20.2" width="3.2" height="2.8" rx=".7" />
      </svg>
    </span>
  )
}
function Brand() {
  return <><Mark /><span className="bt">Emerson<i>.</i><b>dev</b></span></>
}

type NavProps = {
  /** En páginas internas (proyectos, blog) los enlaces apuntan a "/#seccion" y no hay scroll-spy. */
  current?: string
}

/** Navegación: barra superior en escritorio, barra inferior con íconos en celular. Scroll-spy y píldora que desliza en ambas. */
export function Nav({ current }: NavProps = {}) {
  const sub = current !== undefined
  const base = sub ? '/' : ''
  const [active, setActive] = useState(current ?? 'top')
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null)
  const [tab, setTab] = useState<number | null>(null)
  const [more, setMore] = useState(false)
  const linksRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const moreBtn = useRef<HTMLButtonElement>(null)
  // Mientras el scroll suave viaja a la sección elegida, el scroll-spy se pausa:
  // así la píldora camina directo al destino y no salta por cada sección intermedia.
  const lock = useRef(0)

  useEffect(() => {
    if (sub) return
    const vis = new Map<string, boolean>()
    const pick = () => {
      if (lock.current) return
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atEnd) return setActive('contacto')
      const hit = IDS.filter((id) => vis.get(id))
      if (hit.length) setActive(hit[hit.length - 1])
    }
    const io = new IntersectionObserver(
      (es) => { es.forEach((e) => vis.set(e.target.id, e.isIntersecting)); pick() },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    window.addEventListener('scroll', pick, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', pick) }
  }, [sub])

  const jump = useCallback((id: string) => {
    if (sub) return
    setActive(id)
    window.clearTimeout(lock.current)
    const release = () => { window.clearTimeout(lock.current); lock.current = 0; window.removeEventListener('scrollend', release) }
    lock.current = window.setTimeout(release, 1400)
    window.addEventListener('scrollend', release, { once: true })
  }, [sub])

  // posición/ancho de los indicadores
  useEffect(() => {
    const measure = () => {
      const a = linksRef.current?.querySelector<HTMLElement>('a[aria-current]')
      setPill(a && a.offsetWidth ? { x: a.offsetLeft, w: a.offsetWidth } : null)
      const t = tabsRef.current?.querySelector<HTMLElement>('[data-tab][aria-current]')
      setTab(t && t.offsetWidth ? t.offsetLeft + t.offsetWidth / 2 : null)
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  // hoja "Más": Esc, clic fuera, foco atrapado y devuelto al botón
  useEffect(() => {
    if (!more) return
    const sheet = sheetRef.current
    const items = () => [...(sheet?.querySelectorAll<HTMLElement>('a,button') ?? [])]
    items()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); setMore(false); moreBtn.current?.focus() }
      if (e.key === 'Tab') {
        const list = items(); if (!list.length) return
        const first = list[0], last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!sheet?.contains(t) && !moreBtn.current?.contains(t)) setMore(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [more])

  const moreOn = active === 'blog'

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <nav className="topnav" aria-label="Principal">
        <a className="logo" href={sub ? '/' : '#top'} onClick={() => jump('top')} aria-label="Emerson.dev, ir al inicio"><Brand /></a>
        <div className="links" ref={linksRef}>
          <span className="nav-pill" aria-hidden="true" style={pill ? { opacity: 1, width: pill.w, transform: `translateX(${pill.x}px)` } : undefined} />
          {LINKS.map((n) => {
            const id = n.href.slice(1)
            const on = id === active
            const href = sub && n.href === '#top' ? '/' : base + n.href
            return <a key={n.href} href={href} onClick={() => jump(id)} aria-current={on ? (sub ? 'page' : 'location') : undefined} className={on ? 'on' : ''}><i className="ni">{TAB_ICON[id]}</i><span>{n.label}</span></a>
          })}
          {PAGES.map((n) => {
            const on = n.id === active
            return <a key={n.href} href={n.href} aria-current={on ? 'page' : undefined} className={on ? 'on' : ''}><i className="ni">{TAB_ICON[n.id]}</i><span>{n.label}</span></a>
          })}
        </div>
        <a className="cv" href={site.cvUrl} download aria-label="Descargar CV (PDF)">{Glyph.download}<span>Descargar&nbsp;</span><span className="cvt">CV</span></a>
      </nav>

      <nav className="tabbar" aria-label="Secciones">
        <div className="tabs" ref={tabsRef}>
          <span className="tab-ind" aria-hidden="true" style={tab !== null ? { opacity: 1, transform: `translateX(${tab}px)` } : undefined} />
          {TABS.map((n) => {
            const on = n.id === active
            return (
              <a key={n.id} data-tab href={base + n.href} onClick={() => { jump(n.id); setMore(false) }} aria-current={on ? (sub ? 'page' : 'location') : undefined} className={on ? 'on' : ''}>
                <i className="ti">{TAB_ICON[n.id]}</i><span>{n.label}</span>
              </a>
            )
          })}
          <button ref={moreBtn} type="button" data-tab className={moreOn ? 'on' : ''} aria-current={moreOn ? 'true' : undefined}
            aria-expanded={more} aria-controls="mas-menu" onClick={() => setMore((v) => !v)}>
            <i className="ti">{TAB_ICON.more}</i><span>Más</span>
          </button>
        </div>
      </nav>
      <div className={`more-scrim${more ? ' on' : ''}`} aria-hidden="true" />
      <div id="mas-menu" ref={sheetRef} className={`more-sheet${more ? ' on' : ''}`} role="dialog" aria-modal="true" aria-label="Más opciones" inert={!more}>
        <div className="ms-brand" aria-hidden="true"><Brand /><small>Desarrollador backend</small></div>
        <div className="ms-grp">
          <a href={sub ? '/' : '#top'} onClick={() => { jump('top'); setMore(false) }} aria-current={active === 'top' && !sub ? 'location' : undefined}><i className="ti">{TAB_ICON.top}</i>Inicio</a>
          <a href="/blog" aria-current={active === 'blog' ? 'page' : undefined}><i className="ti">{TAB_ICON.blog}</i>Blog</a>
          <a href={site.cvUrl} download onClick={() => setMore(false)}><i className="ti">{Glyph.download}</i>Descargar CV<small>PDF</small></a>
        </div>
        <div className="ms-grp ms-soc">
          <a href={site.githubUrl} target="_blank" rel="noopener noreferrer"><i className="ti">{TAB_ICON.github}</i>GitHub<small>{Glyph.up}</small></a>
          <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer"><i className="ti">{TAB_ICON.linkedin}</i>LinkedIn<small>{Glyph.up}</small></a>
        </div>
      </div>
    </>
  )
}
