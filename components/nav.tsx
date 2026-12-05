import content from '@/content/content.json'
import { PLIEGOS } from '@/lib/pliegos'
import { IndiceMovil } from '@/components/indice-movil'
import { Monograma } from '@/components/monograma'
import { Pausar } from '@/components/pausar'

export function Nav({ home = false }: { home?: boolean }) {
  const href = (hash: string) => (home ? hash : `/${hash}`)
  return (
    <header className="barra">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <div className="nav-bar">
        <a className="marca" href={home ? '#portada' : '/'}>
          <Monograma />
          <span>Emerson Sontay</span>
        </a>
        <nav className="nav-links" aria-label="Secciones">
          {content.nav.map((l, i) => (
            <a key={l.href} className="nav-a enlace" href={href(l.href)}>
              {i > 0 && <span className="punto" aria-hidden="true">·</span>}
              {l.label}
            </a>
          ))}
          <a className="btn btn-sec" href={content.site.cvUrl}>CV</a>
          <Pausar />
        </nav>
        <IndiceMovil home={home} />
      </div>
      <nav className="indice-fijo" aria-label="Pliegos">
        {PLIEGOS.map((p) => (
          <a key={p.n} href={href(p.href)} data-indice={p.n} aria-label={`Pliego ${p.n}`}>
            <span className="raya" aria-hidden="true" />
            {p.n}
          </a>
        ))}
      </nav>
    </header>
  )
}
