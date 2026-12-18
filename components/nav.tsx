'use client'

import { useCallback, useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ProjectLogo, BRAND } from './project-icons'
import { useSlidePill, SlidePill } from './slide-pill'

type NavProps = {
  current?: string
}

function IconBase({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
      {children}
    </svg>
  )
}

function HomeIcon() { return <IconBase><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></IconBase> }
function ProjIcon() { return <IconBase><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></IconBase> }
function TrajIcon() { return <IconBase><path d="M4 10h16v10H4z"/><path d="M8 10V6h8v4"/><path d="M12 10v10"/></IconBase> }
function BlogIcon() { return <IconBase><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" /><path d="M6 6h10" /><path d="M6 10h10" /></IconBase> }
function ContactIcon() { return <IconBase><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></IconBase> }
function SunIcon() { return <IconBase><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></IconBase> }
function MoonIcon() { return <IconBase><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></IconBase> }

const PROJECTS = [
  { id: 'tickets-tic', label: 'Tickets' },
  { id: 'soporte-ti', label: 'Soporte TI' },
  { id: 'formatos-tic', label: 'Formatos' },
  { id: 'openmeld', label: 'OpenMeld' },
  { id: 'agroalerta-ai', label: 'AgroAlerta' },
  { id: 'rastro', label: 'Rastro' }
]

export function Nav({ current }: NavProps = {}) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isProjectPage = pathname.startsWith('/proyectos/')
  const activeProjectId = isProjectPage ? pathname.replace('/proyectos/', '') : null

  const [active, setActive] = useState<string>(current ?? 'inicio')
  const [isDark, setIsDark] = useState<boolean>(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const stripPill = useSlidePill(scrollRef, 'a.project-link[aria-current="page"]', activeProjectId, 'pill-strip')
  const dockPill = useSlidePill(navRef, ':scope > .dock-group > a[aria-current="page"]', `${active}|${pathname}`)

  useEffect(() => {
    const root = document.documentElement
    const saved = localStorage.getItem('theme')
    const darkMedia = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = saved === 'dark' || (!saved && darkMedia) || root.classList.contains('theme-dark')
    setIsDark(dark)
  }, [])

  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    const nextDark = !isDark
    setIsDark(nextDark)
    const nextTheme = nextDark ? 'dark' : 'light'
    root.classList.remove('theme-light', 'theme-dark')
    root.classList.add(`theme-${nextTheme}`)
    root.style.colorScheme = nextTheme
    localStorage.setItem('theme', nextTheme)
  }, [isDark])

  useEffect(() => {
    // current solo fija el estado inicial; en el inicio el observador sigue la seccion visible.
    if (!isHome || isProjectPage) return
    const sections = ['inicio', 'proyectos', 'trayectoria', 'blog', 'contacto']
    let raf = 0
    // Sección activa = la última cuyo inicio ya pasó la línea de lectura (35 % del alto visible).
    // Arriba del todo siempre es Inicio; al final de la página, Contacto.
    const update = () => {
      raf = 0
      const doc = document.documentElement
      if (window.scrollY < 40) { setActive('inicio'); return }
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) { setActive('contacto'); return }
      const line = window.scrollY + window.innerHeight * 0.35
      let currentId = 'inicio'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top + window.scrollY <= line) currentId = id
      }
      setActive(currentId)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [isHome, current, isProjectPage])

  useEffect(() => {
    if (isProjectPage && scrollRef.current) {
      const activeEl = scrollRef.current.querySelector('[aria-current="page"]')
      if (activeEl) {
        // Centrar al instante el proyecto activo: sin animación de scroll que "regrese" al proyecto anterior.
        const box = scrollRef.current
        const el = activeEl as HTMLElement
        box.scrollLeft = Math.max(0, el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2)
      }
    }
  }, [isProjectPage, activeProjectId])

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <nav ref={navRef} className={`dock hairline ${isProjectPage ? 'dock-projects' : 'dock-slide'}`} aria-label="Navegación principal">
        {isProjectPage ? (
          <>
            <div className="dock-group">
              <Link href="/#proyectos" className="icon-only-mobile">
                <span className="glyph"><HomeIcon /></span>
                <span className="label hidden-mobile">Inicio</span>
              </Link>
            </div>
            <div className="dock-divider" aria-hidden="true" />
            <div className="dock-group project-strip" ref={scrollRef}>
              <SlidePill pillRef={stripPill} kind="dock" />
              {PROJECTS.map(p => {
                const isActive = activeProjectId === p.id
                return (
                  <Link 
                    key={p.id} 
                    href={`/proyectos/${p.id}`} 
                    aria-current={isActive ? 'page' : undefined}
                    className={`project-link ${isActive ? 'active' : ''}`}
                    style={isActive ? { color: 'var(--text)' } : {}}
                  >
                    <span className="glyph project-glyph" style={{ color: isActive ? BRAND[p.id] : undefined }}>
                      <ProjectLogo id={p.id} />
                    </span>
                    <span className="label">{p.label}</span>
                  </Link>
                )
              })}
            </div>
            <div className="dock-divider" aria-hidden="true" />
            <div className="dock-group">
              <button type="button" onClick={toggleTheme} className="icon-only-mobile" aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'} title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
                <span className="glyph">{isDark ? <SunIcon /> : <MoonIcon />}</span>
                <span className="label hidden-mobile">{isDark ? 'Claro' : 'Oscuro'}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <SlidePill pillRef={dockPill} kind="dock" />
            {/* Grupo 1 */}
            <div className="dock-group">
              <Link href={isHome ? '#inicio' : '/#inicio'} aria-current={active === 'inicio' ? 'page' : undefined} onClick={() => isHome && setActive('inicio')}>
                <span className="glyph"><HomeIcon /></span>
                <span className="label">Inicio</span>
              </Link>
              <Link href={isHome ? '#proyectos' : '/#proyectos'} aria-current={active === 'proyectos' ? 'page' : undefined} onClick={() => isHome && setActive('proyectos')}>
                <span className="glyph"><ProjIcon /></span>
                <span className="label">Proyectos</span>
              </Link>
              <Link href={isHome ? '#trayectoria' : '/#trayectoria'} aria-current={active === 'trayectoria' ? 'page' : undefined} onClick={() => isHome && setActive('trayectoria')}>
                <span className="glyph"><TrajIcon /></span>
                <span className="label">Trayectoria</span>
              </Link>
            </div>

            <div className="dock-divider" aria-hidden="true" />

            {/* Grupo 2 */}
            <div className="dock-group">
              <Link href="/blog" aria-current={pathname.startsWith('/blog') || (isHome && active === 'blog') ? 'page' : undefined} onClick={() => setActive('blog')}>
                <span className="glyph"><BlogIcon /></span>
                <span className="label">Blog</span>
              </Link>
              <Link href={isHome ? '#contacto' : '/#contacto'} aria-current={active === 'contacto' ? 'page' : undefined} onClick={() => isHome && setActive('contacto')}>
                <span className="glyph"><ContactIcon /></span>
                <span className="label">Contacto</span>
              </Link>
            </div>

            <div className="dock-divider" aria-hidden="true" />

            {/* Grupo 3 */}
            <div className="dock-group">
              <button type="button" onClick={toggleTheme} aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'} title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
                <span className="glyph">{isDark ? <SunIcon /> : <MoonIcon />}</span>
                <span className="label">{isDark ? 'Claro' : 'Oscuro'}</span>
              </button>
            </div>
          </>
        )}
      </nav>
          <div className="dock-fade" aria-hidden="true" />
      <div className="top-fade" aria-hidden="true" />
    </>
  )
}