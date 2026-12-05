import { Fragment, type CSSProperties } from 'react'
import content from '@/content/content.json'
import { POSTS, postPath, formatDate, readingMinutes } from '@/lib/blog'
import { projectPath } from '@/lib/portfolio'
import { Cajetin, Cota, Marcas, Pliego, Titulo } from '@/components/pliego'
import { SlotApi, SlotProximamente } from '@/components/slots'
import { Copiar } from '@/components/copiar'

const iVar = (i: number) => ({ '--i': Math.min(i, 7) }) as CSSProperties

export function Hero() {
  const h = content.hero
  return (
    <Pliego n="00" id="portada" etiqueta={h.kicker} labelledBy="portada-titulo" reticula className="hero">
      <div className="contenedor hero-grid">
        <div className="hero-copy">
          <h1 id="portada-titulo" className="hero-title">
            {h.lines.map((line) => (
              <span className="linea" key={line}><span className="linea-in">{line}</span></span>
            ))}
          </h1>
          <p className="frase serif">{h.phrase}</p>
          <p className="rol">{h.role}</p>
          <p className="mono stack-line">{h.stack}</p>
          <p className="lead hero-p">{h.paragraph}</p>
        </div>
        <figure className="hero-foto" data-reveal>
          <Cota dir="v" label="1:1" />
          <img
            src="/me/me-bust.webp"
            srcSet="/me/me-bust-220.webp 220w, /me/me-bust-300.webp 300w, /me/me-bust.webp 520w"
            sizes="(max-width: 767px) 72vw, 36vw"
            width={520}
            height={614}
            alt={h.photoAlt}
            decoding="async"
          />
          <span className="suelo" aria-hidden="true" />
        </figure>
        <div className="hero-acciones">
          <a className="btn btn-pri" href="#proyectos">{h.cta}</a>
          <a className="btn btn-sec" href={content.site.cvUrl}>{h.cv}</a>
          <Cajetin celdas={h.cajetin} className="cajetin-hero" />
        </div>
      </div>
    </Pliego>
  )
}

function Captura({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  const small = src.replace(/\.webp$/, '-720.webp')
  return (
    <div className="marco">
      <Cota dir="h" label={String(w)} />
      <Cota dir="v" label="UI" />
      <div className="marco-img">
        <img
          src={src}
          srcSet={`${small} 720w, ${src} ${w}w`}
          sizes="(max-width: 767px) calc(100vw - 88px), 50vw"
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}

export function Proyectos() {
  const intro = content.projectsIntro
  return (
    <section id="proyectos" className="pliego bloque-proyectos" aria-labelledby="proyectos-titulo">
      <Marcas />
      <div className="contenedor intro-proyectos">
        <p className="mono span-all">{intro.kicker}</p>
        <Titulo id="proyectos-titulo" clase="h2 span-all">{intro.title}</Titulo>
        <p className="lead medida span-all">{intro.text}</p>
        <p className="nota-honesta span-all">{intro.note}</p>
      </div>
      <div className="contenedor hojas">
        {content.projects.map((p) => {
          const s = p.sheet
          const par = Number(s.n) % 2 === 0
          return (
            <section key={p.id} id={`pliego-${s.n}`} className="pliego-hoja span-all" data-pliego={s.n} aria-labelledby={`titulo-${p.id}`}>
              <article className={`hoja${par ? ' par' : ' impar'}`} data-reveal>
                <Marcas tono="papel" />
                <header className="hoja-top">
                  <span className="num" aria-hidden="true">{s.n}</span>
                  <h3 id={`titulo-${p.id}`} className="h3">{p.title.replace(/ \(Hackathon.*\)$/, '')}</h3>
                  <p className="mono hoja-kicker">{s.kicker}</p>
                  <span className="etiqueta">{s.status}</span>
                </header>
                <div className="hoja-cuerpo">
                  <div className="hoja-texto">
                    <p className="mono bloque-etq">El problema</p>
                    <p>{s.problem}</p>
                    <p className="mono bloque-etq">{s.didLabel}</p>
                    <p>{s.did}</p>
                    <p className="mono bloque-etq">{s.stackLabel}</p>
                    {s.stack && <p className="stack-inline">{s.stack}</p>}
                    {s.aporte && (
                      <ul className="aporte">
                        {s.aporte.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                  </div>
                  <div className="hoja-media">
                    <Captura src={p.image.src} alt={s.alt} w={s.w} h={s.h} />
                  </div>
                </div>
                <footer className="hoja-pie">
                  <p className="hoja-links">
                    <a className="enlace" href={projectPath(p.id)}>Ver caso completo</a>
                    {p.demoUrl && <a className="enlace" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Demo (datos ficticios)</a>}
                    {p.repoUrl && <a className="enlace" href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código</a>}
                  </p>
                  <Cajetin celdas={s.cajetin} tono="papel" />
                </footer>
              </article>
            </section>
          )
        })}
      </div>
    </section>
  )
}

export function Sobre() {
  const a = content.about
  return (
    <Pliego n="05" id="sobre-mi" etiqueta={a.kicker} labelledBy="sobre-titulo" banda>
      <div className="contenedor sobre-grid">
        <div className="sobre-texto">
          <Titulo id="sobre-titulo" em={a.titleEm}>{a.title}</Titulo>
          {a.paragraphs.map((p) => <p key={p.slice(0, 24)} className="medida">{p}</p>)}
          <p className="firma">
            <img src="/me/me-chip-160.webp" width={64} height={64} alt="" loading="lazy" decoding="async" />
            <span className="serif">{a.sign}</span>
          </p>
        </div>
        <div className="ficha filas" data-reveal>
          <ol className="trayectoria">
            {a.timeline.map((hito, i) => (
              <li key={`${hito.year}-${i}`} className="fila" style={iVar(i)}>
                <span className="mono anio">{hito.year}</span>
                <span>{hito.text}</span>
              </li>
            ))}
          </ol>
          <p className="hoy">{a.today}</p>
        </div>
        <SlotProximamente
          etiqueta={a.slot.etiqueta}
          titulo={a.slot.titulo}
          texto={a.slot.texto}
          items={a.slot.items}
        />
      </div>
    </Pliego>
  )
}

export function Metodo() {
  const m = content.metodo
  const rows = content.skills.rows
  return (
    <Pliego n="06" id="como-trabajo" etiqueta={m.kicker} labelledBy="metodo-titulo">
      <div className="contenedor metodo-grid">
        <div className="metodo-texto">
          <Titulo id="metodo-titulo">{m.title}</Titulo>
          <ol className="pasos">
            {m.steps.map((paso, i) => (
              <li key={paso.title}>
                <span className="paso-n" aria-hidden="true">{i + 1}</span>
                <p><strong>{paso.title}</strong> {paso.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <table className="habilidades filas" data-reveal>
          <thead>
            <tr>
              <th scope="col">Categoría</th>
              <th scope="col">Ítems</th>
              <th scope="col">Nivel</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const idx = i === 0 ? 0 : i + 1
              return (
                <Fragment key={row.cat}>
                  <tr className="fila" style={iVar(idx)}>
                    <th scope="row" className="mono">{row.cat}</th>
                    <td>{row.items}</td>
                    <td className="nivel">{row.level}</td>
                  </tr>
                  {row.cat === 'BACKEND' && (
                    <tr className="fila apoyo" style={iVar(1)}>
                      <td colSpan={3}>{content.skills.support}</td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </Pliego>
  )
}

export function Escritos() {
  const e = content.escritos
  return (
    <Pliego n="07" id="escritos" etiqueta={e.kicker} labelledBy="escritos-titulo" banda>
      <div className="contenedor">
        <Titulo id="escritos-titulo" clase="h2 span-all">{e.title}</Titulo>
        <p className="lead medida span-all">{e.intro}</p>
        <div className="lista-escritos filas span-all" data-reveal>
          {POSTS.map((p, i) => (
            <a key={p.slug} className="fila-escrito fila" href={postPath(p.slug)} style={iVar(i)}>
              <time className="mono" dateTime={p.date}>{formatDate(p.date)}</time>
              <span className="titulo">{p.title} <span className="flecha" aria-hidden="true">→</span></span>
              <span className="mono mins">{readingMinutes(p)} min</span>
            </a>
          ))}
        </div>
        <p className="span-all mas-escritos">
          <a className="enlace" href="/blog">{e.more} →</a>
        </p>
      </div>
    </Pliego>
  )
}

export function Api() {
  const a = content.api
  return (
    <Pliego n="08" id="api" etiqueta={a.kicker} labelledBy="api-titulo" reticula>
      <div className="contenedor">
        <SlotApi titulo={a.title} tituloEm={a.titleEm} texto={a.text} etiqueta={a.etiqueta} />
      </div>
    </Pliego>
  )
}

export function Contacto() {
  const c = content.contact
  const site = content.site
  return (
    <Pliego n="09" id="contacto" etiqueta={c.kicker} labelledBy="contacto-titulo">
      <div className="contenedor contacto">
        <h2 id="contacto-titulo" className="sube h-contacto span-all" data-reveal>
          <span className="linea"><span className="linea-in serif">{c.title}</span></span>
        </h2>
        <p className="lead medida span-all">{c.line}</p>
        <p className="correo-linea span-all">
          <a className="correo enlace" href={`mailto:${site.email}`}>{site.email}</a>
          <Copiar email={site.email} copiar={c.copy} copiado={c.copied} />
        </p>
        <ul className="contacto-links filas span-all" data-reveal>
          {c.links.map((l, i) => {
            const href = site[l.key as keyof typeof site]
            const externo = l.key !== 'cvUrl'
            return (
              <li key={l.label} className="fila" style={iVar(i)}>
                <a className="enlace" href={href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="mono span-all nota-idioma">{c.note}</p>
      </div>
    </Pliego>
  )
}
