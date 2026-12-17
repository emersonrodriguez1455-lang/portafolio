'use client'

import { useState, useEffect, useCallback, KeyboardEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PROJECTS } from '@/lib/portfolio'
import { ProjectLogo } from '@/components/project-icons'

export function Projects() {
  const router = useRouter()
  const [active, setActive] = useState(0)
  const [lite, setLite] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isGlobalLite = document.documentElement.classList.contains('lite')
    const pref = localStorage.getItem('lite-carousel')
    if (pref === '1' || (pref === null && isGlobalLite)) {
      setLite(true)
    }

    const checkTheme = () => {
      const root = document.documentElement
      setIsDark(root.classList.contains('theme-dark'))
    }
    checkTheme()

    const observer = new MutationObserver((mutations) => {
      mutations.forEach(m => {
        if (m.attributeName === 'class') {
          checkTheme()
        }
      })
    })
    observer.observe(document.documentElement, { attributes: true })

    return () => observer.disconnect()
  }, [])

  const toggleLite = () => {
    setLite(l => {
      const nl = !l
      localStorage.setItem('lite-carousel', nl ? '1' : '0')
      return nl
    })
  }

  const handlePrev = useCallback(() => {
    setActive(a => (a - 1 + PROJECTS.length) % PROJECTS.length)
  }, [])
  const handleNext = useCallback(() => {
    setActive(a => (a + 1) % PROJECTS.length)
  }, [])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  }

  return (
    <section className="section" id="proyectos" aria-labelledby="heading-proyectos" onKeyDown={onKeyDown}>
      <h2 className="section-heading" id="heading-proyectos">Proyectos</h2>

      {/* Escaparate 3D */}
      <div className={`showcase ${lite ? 'is-lite' : ''}`}>
        <button
          type="button"
          className="lite-toggle"
          onClick={toggleLite}
          aria-pressed={lite}
          title={lite ? "Cambiar a Vista 3D" : "Cambiar a Vista 2D"}
          style={{ fontFamily: 'var(--font)', fontVariantNumeric: 'normal' }}
        >
          {lite ? 'Vista 2D' : 'Vista 3D'}
        </button>

        <div className="carousel">
          {PROJECTS.map((p, idx) => {
            const offset = idx - active
            let vOffset = offset
            if (offset < -2) vOffset += PROJECTS.length
            if (offset > 2) vOffset -= PROJECTS.length

            const isActive = vOffset === 0
            const isVisible = Math.abs(vOffset) <= 1
            const hidden = Math.abs(vOffset) >= 2

            let x = 0
            let rY = 0
            let scale = 1
            let opacity = 0
            
            if (isActive) {
              x = 0; rY = 0; scale = 1; opacity = 1;
            } else if (vOffset === -1) {
              x = -62; rY = 10; scale = 0.92; opacity = 0.55;
            } else if (vOffset === 1) {
              x = 62; rY = -10; scale = 0.92; opacity = 0.55;
            }

            const activeContent = (
              <picture>
                <img
                  src={p.img.dark && isDark ? p.img.dark : p.img.light}
                  alt={p.img.alt}
                  width={1366}
                  height={854}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            )

            return (
              <div
                key={p.id}
                className={`card window hairline ${isActive ? 'is-active' : ''}`}
                style={{
                  ['--x' as string]: x,
                  ['--ry' as string]: `${rY}deg`,
                  ['--s' as string]: scale,
                  transform: lite 
                    ? (isActive ? 'none' : 'translateX(-9999px)')
                    : `translateX(calc(var(--mx, var(--x)) * 1%)) rotateY(var(--ry)) scale(var(--s))`,
                  opacity: lite ? (isActive ? 1 : 0) : `var(--mo, ${opacity})`,
                  pointerEvents: (lite ? !isActive : hidden) ? 'none' : 'auto',
                  zIndex: isActive ? 10 : 5,
                  cursor: isActive ? 'pointer' : 'pointer'
                }}
                onClick={() => {
                  if (isActive) {
                    router.push(`/proyectos/${p.id}`)
                  } else if (!hidden) {
                    setActive(idx)
                  }
                }}
                aria-hidden={!isActive}
                aria-label={isActive ? `Abrir detalle de ${p.title}` : undefined}
                role={isActive ? "link" : "button"}
              >
                {activeContent}
              </div>
            )
          })}
        </div>

        <div className="carousel-nav" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '16px', position: 'relative', zIndex: 20 }}>
          <button onClick={handlePrev} aria-label="Proyecto anterior" style={{ width: '32px', height: '32px', display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--edge)', color: 'var(--text)', cursor: 'pointer' }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <span style={{ fontSize: '14px', color: 'var(--muted)', fontVariantNumeric: 'tabular-nums' }}>
            {active + 1} / {PROJECTS.length}
          </span>
          <button onClick={handleNext} aria-label="Proyecto siguiente" style={{ width: '32px', height: '32px', display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--edge)', color: 'var(--text)', cursor: 'pointer' }}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      <ul className="rows" role="tablist" aria-label="Proyectos de Emerson Sontay">
        {PROJECTS.map((p, idx) => {
          const isActive = idx === active
          return (
            <li key={p.id} role="presentation">
              <button
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-controls={`panel-${p.id}`}
                aria-selected={isActive}
                className={`row ${isActive ? 'is-active' : ''}`}
                onClick={() => setActive(idx)}
                style={{ ['--brand' as string]: p.swatch }}
              >
                <span className="swatch-icon" aria-hidden="true">
                  <ProjectLogo id={p.id} />
                </span>
                <span className="company">{p.title}</span>
                <span className="role">{p.shortRole}</span>
                <span className="rule" aria-hidden="true" />
                <span className="years">
                  <span className="when">{p.year}</span>
                  <svg
                    className="external"
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12 12 4M6 4h6v6" />
                  </svg>
                </span>
              </button>

              {isActive && (
                <div
                  id={`panel-${p.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${p.id}`}
                  className="project-detail"
                  style={{ ['--brand' as string]: p.swatch }}
                >
                  <p className="project-detail-desc">{p.summary}</p>
                  <dl className="project-detail-grid">
                    {p.problem && (
                      <>
                        <dt>Problema</dt>
                        <dd>{p.problem}</dd>
                      </>
                    )}
                    {p.contribution && (
                      <>
                        <dt>Aporte</dt>
                        <dd>{p.contribution}</dd>
                      </>
                    )}
                    {p.chips.length > 0 && (
                      <>
                        <dt>Stack</dt>
                        <dd>{p.chips.join(', ')}</dd>
                      </>
                    )}
                  </dl>
                  <div className="project-detail-actions">
                    {p.demoUrl && (
                      <a href={p.demoUrl} className="primary-link" target="_blank" rel="noopener noreferrer" style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}>
                        Demo en vivo ↗
                      </a>
                    )}
                    <Link href={`/proyectos/${p.id}`} className="main-link">
                      Ver detalle completo →
                    </Link>
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                        Código en GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
