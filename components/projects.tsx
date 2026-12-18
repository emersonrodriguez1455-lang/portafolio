'use client'

import { useState, useEffect, useCallback, useRef, KeyboardEvent } from 'react'
import { useSlidePill, SlidePill } from '@/components/slide-pill'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PROJECTS } from '@/lib/portfolio'
import { ProjectLogo, BTN } from '@/components/project-icons'
import { ThemeImg } from '@/components/theme-img'

export function Projects() {
  const router = useRouter()
  const [active, setActive] = useState(0)
  const [lite, setLite] = useState(false)
  const tabsRef = useRef<HTMLDivElement>(null)
  const tabPill = useSlidePill(tabsRef, '.project-tab.is-active', active)

  useEffect(() => {
    const isGlobalLite = document.documentElement.classList.contains('lite')
    const pref = localStorage.getItem('lite-carousel')
    if (pref === '1' || (pref === null && isGlobalLite)) {
      setLite(true)
    }

  }, [])

  // Mantiene visible la pestaña activa en el selector (móvil), sin mover la página
  useEffect(() => {
    const tabs = document.querySelector<HTMLElement>('.project-tabs')
    const tab = tabs?.querySelector<HTMLElement>('.project-tab.is-active')
    if (!tabs || !tab) return
    const left = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2
    tabs.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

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
              x = -70; rY = 12; scale = 0.86; opacity = 0.1;
            } else if (vOffset === 1) {
              x = 70; rY = -12; scale = 0.86; opacity = 0.1;
            }

            const activeContent = (
              <ThemeImg light={p.img.light} dark={p.img.dark} alt={p.img.alt} width={1440} height={900} loading={isVisible ? 'eager' : 'lazy'} />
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
                {isActive && (
                  <span className="card-hint" aria-hidden="true">Clic para ver más <span className="card-hint-arrow">↗</span></span>
                )}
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

      {/* Selector compacto: solo se lee el proyecto activo */}
      <div className="project-tabs" ref={tabsRef} role="tablist" aria-label="Proyectos de Emerson Sontay">
        <SlidePill pillRef={tabPill} kind="tab" />
        {PROJECTS.map((p, idx) => {
          const isActive = idx === active
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-controls="panel-proyecto"
              aria-selected={isActive}
              className={`project-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(idx)}
              style={{ ['--brand' as string]: p.swatch, ['--btn' as string]: BTN[p.id] || '#2f6f3e' }}
            >
              <span className="swatch-icon" aria-hidden="true">
                <ProjectLogo id={p.id} />
              </span>
              <span>{p.short}</span>
            </button>
          )
        })}
      </div>

      {(() => {
        const p = PROJECTS[active]
        return (
          <div
            key={p.id}
            id="panel-proyecto"
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className="project-panel"
            style={{ ['--brand' as string]: p.swatch, ['--btn' as string]: BTN[p.id] || '#2f6f3e' }}
          >
            <div className="project-panel-head">
              <h3 className="project-panel-title">{p.title}</h3>
              <span className="project-panel-meta">{p.year}</span>
            </div>
            <p className="project-panel-role">{p.status}</p>
            <p className="project-detail-desc">{p.summary}</p>
            <div className="project-detail-actions">
              {p.demoUrl && (
                <a href={p.demoUrl} className="primary-link" target="_blank" rel="noopener noreferrer" style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}>
                  Demo en vivo ↗
                </a>
              )}
              {p.landingUrl && (
                <a href={p.landingUrl} className="primary-link" target="_blank" rel="noopener noreferrer" style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}>
                  Ver landing ↗
                </a>
              )}
              {p.apkUrl && (
                <a href={p.apkUrl} className="detail-cta apk-cta">
                  Descargar APK ↓
                </a>
              )}
              <Link href={`/proyectos/${p.id}`} className="main-link detail-cta">
                Ver caso completo <span aria-hidden="true">→</span>
              </Link>
            </div>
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
            <div className="project-detail-actions project-detail-secondary">
              {p.repoUrl && (
                <a href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                  Código en GitHub ↗
                </a>
              )}
            </div>
            <p className="detail-hint">La imagen del proyecto y «Ver caso completo» abren el detalle.</p>
          </div>
        )
      })()}
    </section>
  )
}
