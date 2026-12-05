import type { ReactNode } from 'react'

export function Marcas({ tono = 'oscuro' }: { tono?: 'oscuro' | 'papel' }) {
  return (
    <div className={`marcas marcas-${tono}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" className="m m0"><path d="M0 .5H10M.5 0V10" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
      <svg viewBox="0 0 16 16" className="m m90"><path d="M0 .5H10M.5 0V10" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
      <svg viewBox="0 0 16 16" className="m m180"><path d="M0 .5H10M.5 0V10" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
      <svg viewBox="0 0 16 16" className="m m270"><path d="M0 .5H10M.5 0V10" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
    </div>
  )
}

/** Bloque de título de plano. Cada celda es el texto exacto del copy. */
export function Cajetin({ celdas, tono = 'oscuro', className = '' }: { celdas: readonly string[]; tono?: 'oscuro' | 'papel'; className?: string }) {
  return (
    <div className={`cajetin cajetin-${tono} ${className}`.trim()}>
      {celdas.map((c) => <span key={c}>{c}</span>)}
    </div>
  )
}

/** Línea de cota. El trazo se dibuja al entrar en pantalla (E3). */
export function Cota({ dir, label }: { dir: 'v' | 'h'; label: string }) {
  const vertical = dir === 'v'
  return (
    <span className={`cota cota-${dir}`}>
      <svg viewBox={vertical ? '0 0 24 400' : '0 0 400 24'} preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {vertical ? (
            <>
              <path className="cota-trazo" d="M12 0V400" pathLength={1} />
              <path className="cota-trazo" d="M4 0H20M4 400H20" pathLength={1} />
            </>
          ) : (
            <>
              <path className="cota-trazo" d="M0 12H400" pathLength={1} />
              <path className="cota-trazo" d="M0 4V20M400 4V20" pathLength={1} />
            </>
          )}
        </g>
      </svg>
      <span className="cota-label">{label}</span>
    </span>
  )
}

export function Pliego({
  n,
  id,
  etiqueta,
  labelledBy,
  banda = false,
  reticula = false,
  tema,
  className = '',
  children,
}: {
  n?: string
  id: string
  etiqueta?: string
  labelledBy: string
  banda?: boolean
  reticula?: boolean
  tema?: 'claro' | 'acento'
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={`pliego${banda ? ' banda' : ''}${reticula ? ' reticula' : ''}${tema === 'claro' ? ' tema-claro' : ''}${tema === 'acento' ? ' pliego-acento' : ''}${className ? ' ' + className : ''}`}
      {...(n ? { 'data-pliego': n } : {})}
      aria-labelledby={labelledBy}
    >
      <Marcas />
      {(etiqueta || n) && (
        <div className="pliego-cabeza">
          {etiqueta && <p className="pliego-n mono" aria-hidden="true">{etiqueta}</p>}
          {n && <p className="mini-cajetin mono" aria-hidden="true">{`HOJA ${n}/09 · ESCALA 1:1`}</p>}
        </div>
      )}
      <div className="pliego-rule" aria-hidden="true" />
      {children}
    </section>
  )
}

export function Titulo({
  id,
  children,
  em,
  clase = 'h2',
}: {
  id: string
  children: string
  em?: string
  clase?: string
}) {
  return (
    <h2 id={id} className={`sube ${clase}`} data-reveal>
      <span className="linea"><span className="linea-in">{children}</span></span>
      {em && <span className="linea"><span className="linea-in serif">{em}</span></span>}
      <span className="barra-titulo" aria-hidden="true" />
    </h2>
  )
}
