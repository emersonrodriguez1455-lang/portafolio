import { Marcas } from '@/components/pliego'

export type MarcoItem = { src?: string; alt?: string; titulo?: string; pie?: string }

export function MarcosVacios({ items }: { items: readonly MarcoItem[] }) {
  return (
    <div className="marcos">
      {items.map((item, i) => (
        <figure key={item.titulo || item.pie || i} className={`marco-vacio gira-${i % 3}`}>
          <span className="cinta" aria-hidden="true" />
          <span className="cruz" aria-hidden="true" />
          {item.src && <img src={item.src} alt={item.alt || ''} loading="lazy" decoding="async" />}
          <figcaption>
            {item.titulo && <span className="mono">{item.titulo}</span>}
            <span className="mono prox">Próximamente</span>
            {item.pie && <span className="marco-pie">{item.pie}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function SlotProximamente({
  etiqueta,
  titulo,
  texto,
  items,
}: {
  etiqueta: string
  titulo: string
  texto: string
  items: readonly MarcoItem[]
}) {
  return (
    <div className="slot-prox llega" data-reveal>
      <span className="etiqueta">{etiqueta}</span>
      <h3 className="h3">{titulo}</h3>
      <MarcosVacios items={items} />
      <p className="medida">{texto}</p>
    </div>
  )
}

// TODO(API): reemplazar cuando Emerson dé luz verde
export function SlotApi({
  titulo,
  tituloEm,
  texto,
  etiqueta,
}: {
  titulo: string
  tituloEm: string
  texto: string
  etiqueta: string
}) {
  return (
    <div className="slot-api llega" data-reveal>
      <span className="etiqueta">{etiqueta}</span>
      <h2 id="api-titulo" className="sube h2">
        <span className="linea"><span className="linea-in">{titulo},</span></span>
        <span className="linea"><span className="linea-in serif">{tituloEm}</span></span>
        <span className="barra-titulo" aria-hidden="true" />
      </h2>
      <p className="lead medida">{texto}</p>
      <svg className="esquema" viewBox="0 0 720 120" role="img" aria-label="Esquema vacío: cliente, servidor y base de datos">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="8" y="28" width="180" height="64" />
          <rect x="270" y="28" width="180" height="64" />
          <rect x="532" y="28" width="180" height="64" />
          <path className="cota-trazo" d="M188 60H270" pathLength={1} />
          <path className="cota-trazo" d="M450 60H532" pathLength={1} />
          <path className="cota-trazo" d="M8 8H712M8 4V12M712 4V12" pathLength={1} />
        </g>
        <g className="esquema-nombres">
          <text x="98" y="66" textAnchor="middle">Cliente</text>
          <text x="360" y="66" textAnchor="middle">Servidor</text>
          <text x="622" y="66" textAnchor="middle">Base de datos</text>
        </g>
      </svg>
    </div>
  )
}
