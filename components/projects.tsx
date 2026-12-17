'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PROJECTS, type ProjectView } from '@/lib/portfolio'

export function Projects() {
  const [active, setActive] = useState(0)
  const cur = PROJECTS[active] ?? PROJECTS[0]

  return (
    <section className="section" id="proyectos" aria-labelledby="heading-proyectos">
      <h2 className="section-heading" id="heading-proyectos">Proyectos</h2>

      {/* Ventana de visualización con captura limpia */}
      <div className="window hairline" tabIndex={-1}>
        <img
          key={cur.id}
          src={cur.img.light}
          alt={cur.img.alt}
          width={1366}
          height={854}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Filas de proyectos estilo lamperti */}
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
                style={{ ['--swatch' as string]: p.swatch }}
              >
                <span className="swatch" aria-hidden="true" />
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
                    <Link href={`/proyectos/${p.id}`} className="main-link">
                      Ver detalle completo →
                    </Link>
                    {p.demoUrl && (
                      <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                        Demo en vivo ↗
                      </a>
                    )}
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
