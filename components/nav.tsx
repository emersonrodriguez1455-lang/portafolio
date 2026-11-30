'use client'

import { useEffect, useRef, useState } from 'react'
import { content, site } from '@/lib/portfolio'
import { Glyph } from '@/components/icons'

const LINKS = [{ label: 'Inicio', href: '#top' }, ...content.nav]
const IDS = LINKS.map((l) => l.href.slice(1))
// Enlaces a páginas propias (no secciones del inicio). Se agregan aquí cuando existan.
const PAGES: { label: string; href: string; id: string }[] = [{ label: 'Blog', href: '/blog', id: 'blog' }]

const I = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const TAB_ICON: Record<string, React.ReactNode> = {
  proyectos: <svg viewBox="0 0 24 24" {...I}><rect x="3" y="4" width="18" height="12" rx="2.5" /><path d="M8 20h8M12 16v4" /></svg>,
  'sobre-mi': <svg viewBox="0 0 24 24" {...I}><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c.6-3.8 3.7-6 7.5-6s6.9 2.2 7.5 6" /></svg>,
  habilidades: <svg viewBox="0 0 24 24" {...I}><path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5l-3 14" /></svg>,
  blog: <svg viewBox="0 0 24 24" {...I}><path d="M5 4.5h10.5L19 8v11.5H5z" /><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4.5" /></svg>,
  contacto: <svg viewBox="0 0 24 24" {...I}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m3.5 8 8.5 5.5L20.5 8" /></svg>,
}
const TABS = [...content.nav.map((n) => ({ ...n, id: n.href.slice(1), page: false })), ...PAGES.map((n) => ({ ...n, page: true }))]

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
  const [tab, setTab] = useState<{ x: number; w: number } | null>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

  // sección activa: la que cruza la línea del 45 % del viewport (y "contacto" al llegar al final)
  useEffect(() => {
    if (sub) return
    const vis = new Map<string, boolean>()
    const pick = () => {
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

  // posición/ancho de los indicadores
  useEffect(() => {
    const measure = () => {
      const a = linksRef.current?.querySelector<HTMLElement>('a[aria-current="true"]')
      setPill(a && a.offsetWidth ? { x: a.offsetLeft, w: a.offsetWidth } : null)
      const t = tabsRef.current?.querySelector<HTMLElement>('a[aria-current="true"]')
      setTab(t && t.offsetWidth ? { x: t.offsetLeft, w: t.offsetWidth } : null)
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <>
      <nav className="topnav" aria-label="Principal">
        <a className="logo" href={sub ? '/' : '#top'}>Emerson<b>.</b>dev</a>
        <div className="links" ref={linksRef}>
          <span className="nav-pill" aria-hidden="true" style={pill ? { opacity: 1, width: pill.w, transform: `translateX(${pill.x}px)` } : undefined} />
          {LINKS.map((n) => {
            const on = n.href.slice(1) === active
            const href = sub && n.href === '#top' ? '/' : base + n.href
            return <a key={n.href} href={href} aria-current={on ? 'true' : undefined} className={on ? 'on' : ''}>{n.label}</a>
          })}
          {PAGES.map((n) => {
            const on = n.id === active
            return <a key={n.href} href={n.href} aria-current={on ? 'true' : undefined} className={on ? 'on' : ''}>{n.label}</a>
          })}
        </div>
        <a className="cv" href={site.cvUrl} download aria-label="Descargar CV">{Glyph.download}<span>Descargar&nbsp;</span><span className="cvt">CV</span></a>
      </nav>

      <nav className="tabbar" aria-label="Secciones">
        <div className="tabs" ref={tabsRef} style={{ gridTemplateColumns: `repeat(${TABS.length},1fr)` }}>
          <span className="tab-ind" aria-hidden="true" style={tab ? { opacity: 1, width: tab.w, transform: `translateX(${tab.x}px)` } : undefined} />
          {TABS.map((n) => {
            const on = n.id === active
            return (
              <a key={n.id} href={n.page ? n.href : base + n.href} aria-current={on ? 'true' : undefined} className={on ? 'on' : ''}>
                {TAB_ICON[n.id]}<span>{n.label}</span>
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
