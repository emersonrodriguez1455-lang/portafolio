'use client'

import { useState, useEffect, useCallback, KeyboardEvent } from 'react'
import Link from 'next/link'
import { PROJECTS } from '@/lib/portfolio'
import { ProjectIcons } from '@/components/project-icons'

export function Projects() {
  const [active, setActive] = useState(0)
  const [lite, setLite] = useState(false)

  useEffect(() => {
    const isGlobalLite = document.documentElement.classList.contains('lite')
    const pref = localStorage.getItem('lite-carousel')
    if (pref === '1' || (pref === null && isGlobalLite)) {
      setLite(true)
    }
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
          title="Alternar Modo Liviano (2D/3D)"
        >
          {lite ? '2D' : '3D'}
        </button>

        <div className="carousel">
          {PROJECTS.map((p, idx) => {
            const offset = idx - active
            // Handle wrap-around math for visual offset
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
                  zIndex: isActive ? 10 : 5
                }}
                onClick={() => !isActive && !hidden && setActive(idx)}
                aria-hidden={!isActive}
              >
                <picture>
                  {p.img.dark && <source srcSet={p.img.dark} media="(prefers-color-scheme: dark)" />}
                  <img
                    src={p.img.light}
                    alt={p.img.alt}
                    width={1366}
                    height={854}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            )
          })}
        </div>

        <div className="carousel-nav">
          <button onClick={handlePrev} aria-label="Proyecto anterior">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <button onClick={handleNext} aria-label="Proyecto siguiente">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 5l7 7-7 7"/></svg>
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
                  {ProjectIcons[p.id] || <span className="swatch" />}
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
