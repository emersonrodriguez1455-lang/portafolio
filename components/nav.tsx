'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavProps = {
  current?: string
}

function HomeMono() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}
function HomeColor() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function ProjMono() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}
function ProjColor() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}

function BlogMono() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10" />
      <path d="M6 10h10" />
    </svg>
  )
}
function BlogColor() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10" />
      <path d="M6 10h10" />
    </svg>
  )
}

function ContactMono() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}
function ContactColor() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

export function Nav({ current }: NavProps = {}) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [active, setActive] = useState<string>(current ?? 'inicio')
  const [isDark, setIsDark] = useState<boolean>(false)

  // Sincronizar estado inicial de tema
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

  // Scroll spy en página de inicio
  useEffect(() => {
    if (!isHome || current) return
    const sections = ['inicio', 'proyectos', 'stack', 'trayectoria', 'blog', 'contacto']
    const mapSectionToNav = (id: string) => {
      if (id === 'stack' || id === 'trayectoria') return 'inicio'
      return id
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(mapSectionToNav(entry.target.id))
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [isHome, current])

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <nav className="dock hairline" aria-label="Navegación principal">
        <Link
          href={isHome ? '#inicio' : '/#inicio'}
          aria-current={active === 'inicio' ? 'page' : undefined}
          onClick={() => isHome && setActive('inicio')}
        >
          <span className="glyph">
            <span className="mono"><HomeMono /></span>
            <span className="color"><HomeColor /></span>
          </span>
          <span>Inicio</span>
        </Link>

        <Link
          href={isHome ? '#proyectos' : '/#proyectos'}
          aria-current={active === 'proyectos' ? 'page' : undefined}
          onClick={() => isHome && setActive('proyectos')}
        >
          <span className="glyph">
            <span className="mono"><ProjMono /></span>
            <span className="color"><ProjColor /></span>
          </span>
          <span>Proyectos</span>
        </Link>

        <Link
          href={isHome ? '#blog' : '/blog'}
          aria-current={active === 'blog' ? 'page' : undefined}
          onClick={() => isHome && setActive('blog')}
        >
          <span className="glyph">
            <span className="mono"><BlogMono /></span>
            <span className="color"><BlogColor /></span>
          </span>
          <span>Blog</span>
        </Link>

        <Link
          href={isHome ? '#contacto' : '/#contacto'}
          aria-current={active === 'contacto' ? 'page' : undefined}
          onClick={() => isHome && setActive('contacto')}
        >
          <span className="glyph">
            <span className="mono"><ContactMono /></span>
            <span className="color"><ContactColor /></span>
          </span>
          <span>Contacto</span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        >
          <span className="glyph">
            <span className="mono">{isDark ? <SunIcon /> : <MoonIcon />}</span>
            <span className="color" style={{ color: 'var(--accent)' }}>
              {isDark ? <SunIcon /> : <MoonIcon />}
            </span>
          </span>
          <span>{isDark ? 'Claro' : 'Oscuro'}</span>
        </button>
      </nav>
    </>
  )
}
