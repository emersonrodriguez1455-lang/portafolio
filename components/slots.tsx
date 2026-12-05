import { Marcas } from '@/components/pliego'

export function SlotProximamente({
  etiqueta,
  titulo,
  texto,
  items,
}: {
  etiqueta: string
  titulo: string
  texto: string
  items: readonly string[]
}) {
  return (
    <div className="slot-prox" data-reveal>
      <span className="etiqueta">{etiqueta}</span>
      <h3 className="h3">{titulo}</h3>
      <div className="marcos">
        {items.map((item) => (
          <figure key={item} className="marco-vacio">
            <Marcas />
            <figcaption className="mono">{item}</figcaption>
          </figure>
        ))}
      </div>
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
    <div className="slot-api" data-reveal>
      <span className="etiqueta">{etiqueta}</span>
      <h2 id="api-titulo" className="sube h2">
        <span className="linea"><span className="linea-in">{titulo},</span></span>
        <span className="linea"><span className="linea-in serif">{tituloEm}</span></span>
      </h2>
      <p className="lead medida">{texto}</p>
      <svg className="esquema" viewBox="0 0 720 180" role="img" aria-label="Esquema vacío: cliente, servidor y base de datos">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="24" y="46" width="168" height="88" />
          <rect x="276" y="46" width="168" height="88" />
          <rect x="528" y="46" width="168" height="88" />
          <path className="cota-trazo" d="M192 90H276" pathLength={1} />
          <path className="cota-trazo" d="M444 90H528" pathLength={1} />
        </g>
        <g className="esquema-nombres">
          <text x="108" y="98" textAnchor="middle">Cliente</text>
          <text x="360" y="98" textAnchor="middle">Servidor</text>
          <text x="612" y="98" textAnchor="middle">Base de datos</text>
        </g>
      </svg>
    </div>
  )
}
