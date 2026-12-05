import type { CSSProperties } from 'react'
import content from '@/content/content.json'
import { POSTS, postPath, formatDateCorta, readingMinutes } from '@/lib/blog'
import { projectPath } from '@/lib/portfolio'
import { Marcas, Pliego, Titulo } from '@/components/pliego'
import { MarcosVacios, SlotApi, SlotProximamente } from '@/components/slots'
import { Copiar } from '@/components/copiar'
import { CarruselProyectos, type SlideMeta } from '@/components/carrusel-proyectos'

const iVar = (i: number) => ({ '--i': Math.min(i, 7) }) as CSSProperties

const CORTES: Record<string, string> = {
  'tickets-tic': 'En las pruebas descubrí',
  'formatos-tic': 'Diseñé el PDF',
  'agroalerta-ai': 'Después del hackathon',
}

const SELLO: Record<string, string> = {
  'tickets-tic': 'PRESENTADO',
  'formatos-tic': 'EN USO',
  'agroalerta-ai': 'HACKATÓN 2026',
  rastro: 'HACKATÓN 2026',
}

const NOTA: Record<string, string> = {
  'tickets-tic': 'Lo probé hasta que dejó de borrar lo que escribías.',
  'formatos-tic': 'Seis formatos de papel, ahora dos.',
  'agroalerta-ai': '12 horas, un modelo publicado y una idea.',
  rastro: 'Aquí puse ideas y diseño; el código no fue mío.',
}

const CORTO: Record<string, string> = {
  'tickets-tic': 'Tickets TIC',
  'formatos-tic': 'Formatos TIC',
  'agroalerta-ai': 'AgroAlerta AI',
  rastro: 'Rastro',
}

function partir(id: string, texto: string) {
  const marca = CORTES[id]
  if (!marca) return [texto]
  const i = texto.indexOf(marca)
  if (i <= 0) return [texto]
  return [texto.slice(0, i).trim(), texto.slice(i).trim()]
}

export function Hero() {
  const h = content.hero
  return (
    <section className="hero" id="portada" data-pliego="00" aria-labelledby="portada-titulo">
      <Marcas />
      <div className="hero-txt">
        <p className="mono">HOJA 00/09 · PORTADA · ESCALA 1:1</p>
        <h1 id="portada-titulo" className="hero-title">
          <span className="linea"><span className="linea-in">Construyo la parte</span></span>
          <span className="linea"><span className="linea-in">que no se ve<span className="punto">.</span></span></span>
        </h1>
        <p className="hero-lead">Emerson Sontay, Desarrollador Backend en Chimaltenango, Guatemala. Node.js, Express, SQL y APIs REST.</p>
        <div className="hero-acciones">
          <a className="btn btn-pri" href="#proyectos">{h.cta}</a>
          <a className="btn btn-sec" href={content.site.cvUrl}>{h.cv}</a>
        </div>
        <p className="nota-margen nota-hero">Desde Chimaltenango.</p>
      </div>
      <div className="hero-escena">
        <div className="hero-bloque" aria-hidden="true" />
        <div className="hero-cota" aria-hidden="true"><b>E. SONTAY · ESC 1:1</b></div>
        <div className="hero-recorte foto-inclina" data-reveal>
          <img
            className="hero-foto-img"
            src="/me/emerson-hero-900.webp"
            srcSet="/me/emerson-hero-600.webp 600w, /me/emerson-hero-900.webp 900w"
            sizes="(min-width: 1100px) 46vw, 92vw"
            width={900}
            height={1600}
            alt={h.photoAlt}
            decoding="async"
          />
        </div>
        <div className="sello-hero" data-reveal aria-hidden="true">
          CHIMALTENANGO<br />· GUATEMALA ·<br />PERITO EN<br />COMPUTACIÓN
        </div>
      </div>
    </section>
  )
}

function Captura({ src, alt, w, h, eager }: { src: string; alt: string; w: number; h: number; eager?: boolean }) {
  const small = src.replace(/\.webp$/, '-720.webp')
  return (
    <div className="marco">
      <CotaLite />
      <div className="marco-img foto-inclina">
        <img
          src={src}
          srcSet={`${small} 720w, ${src} ${w}w`}
          sizes="(max-width: 767px) 80vw, 50vw"
          alt={alt}
          width={w}
          height={h}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    </div>
  )
}

function CotaLite() {
  return (
    <span className="cota cota-h cota-ancha" aria-hidden="true">
      <svg viewBox="0 0 400 24" preserveAspectRatio="none">
        <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <path className="cota-trazo" d="M0 12H400" pathLength={1} />
          <path className="cota-trazo" d="M0 4V20M400 4V20" pathLength={1} />
        </g>
      </svg>
    </span>
  )
}

export function Proyectos() {
  const intro = content.projectsIntro
  const items: SlideMeta[] = content.projects.map((p) => ({ n: p.sheet.n, id: p.id, corto: CORTO[p.id] || p.title }))
  return (
    <section id="proyectos" className="pliego bloque-proyectos" data-pliego="proyectos" aria-labelledby="proyectos-titulo">
      <Marcas />
      <div className="contenedor intro-proyectos">
        <p className="mono span-all">{intro.kicker}</p>
        <Titulo id="proyectos-titulo" clase="h2 span-all">{intro.title}</Titulo>
        <p className="lead medida span-all">{intro.text}</p>
        <p className="nota-honesta span-all">{intro.note}</p>
      </div>
      <CarruselProyectos items={items}>
        {content.projects.map((p, index) => {
          const s = p.sheet
          const par = Number(s.n) % 2 === 0
          const titulo = p.title.replace(/ \(Hackathon.*\)$/, '')
          return (
            <article
              key={p.id}
              id={`p-${p.id}`}
              data-i={index}
              data-n={s.n}
              className={`hoja car-slide${par ? ' par' : ' impar'}${index === 0 ? ' activa llega' : ''}`}
              {...(index === 0 ? { 'data-reveal': '' } : {})}
              aria-roledescription="diapositiva"
              aria-label={`${index + 1} de 4: ${titulo}`}
            >
              <Marcas tono="papel" />
              <header className="hoja-top">
                <span className="num" aria-hidden="true">{s.n}</span>
                <h3 id={`titulo-${p.id}`} className="h3">{titulo}</h3>
                <p className="mono hoja-kicker">{s.kicker}</p>
              </header>
              <div className="hoja-cuerpo">
                <div className="hoja-texto">
                  <p className="mono bloque-etq">El problema</p>
                  {partir(p.id + '-problema', s.problem).map((t) => <p key={t.slice(0, 18)} className="cuerpo-p">{t}</p>)}
                  <p className="mono bloque-etq">{s.didLabel}</p>
                  {partir(p.id, s.did).map((t) => <p key={t.slice(0, 18)} className="cuerpo-p">{t}</p>)}
                  <p className="mono bloque-etq">{s.stackLabel}</p>
                  {s.stack && <p className="stack-inline cuerpo-p">{s.stack}</p>}
                  {s.aporte && (
                    <ul className="aporte cuerpo-p">
                      {s.aporte.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  <p className="nota-margen nota-hoja">{NOTA[p.id]}</p>
                </div>
                <div className="hoja-media">
                  <Captura src={p.image.src} alt={s.alt} w={s.w} h={s.h} eager={index === 0} />
                  <span className="sello-estado" data-reveal>{SELLO[p.id]}</span>
                </div>
              </div>
              <footer className="hoja-pie">
                <p className="hoja-links">
                  <a className="enlace enlace-fijo" href={projectPath(p.id)}>Ver caso completo <span aria-hidden="true">→</span></a>
                  {p.demoUrl && <a className="enlace enlace-fijo" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Demo (datos ficticios) <span aria-hidden="true">↗</span></a>}
                  {p.repoUrl && <a className="enlace enlace-fijo" href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código <span aria-hidden="true">↗</span></a>}
                </p>
                <div className="cajetin cajetin-papel">
                  {s.cajetin.map((c) => <span key={c}>{c}</span>)}
                </div>
              </footer>
            </article>
          )
        })}
      </CarruselProyectos>
    </section>
  )
}

export function Sobre() {
  const a = content.about
  return (
    <Pliego n="05" id="sobre-mi" etiqueta={a.kicker} labelledBy="sobre-titulo" tema="claro">
      <div className="contenedor sobre-grid">
        <div className="sobre-texto">
          <Titulo id="sobre-titulo" em={a.titleEm}>{a.title}</Titulo>
          {a.paragraphs.map((p, i) => (
            <p key={p.slice(0, 24)} className="medida">
              {p}
              {i === 0 && <span className="nota-margen nota-sobre">Aquí aprendí a cobrar, despachar y no perder la calma.</span>}
            </p>
          ))}
          <div className="firma">
            <img src="/me/me-chip-160.webp" width={72} height={72} alt="" loading="lazy" decoding="async" />
            <span>
              <span className="serif">{a.sign}</span>
              <span className="mono firma-lugar">Chimaltenango, Guatemala · 2026</span>
            </span>
          </div>
        </div>
        <div className="ficha filas llega" data-reveal>
          <ol className="trayectoria">
            {a.timeline.map((hito, i) => (
              <li key={`${hito.year}-${i}`} className="fila" style={iVar(i)}>
                <span className="mono anio">{hito.year}</span>
                <span>{hito.text}</span>
              </li>
            ))}
          </ol>
          <p className="hoy"><span className="mono">Hoy</span> {a.today}</p>
        </div>
        <article className="comunidad llega" data-reveal>
          <span className="mono">Comunidad</span>
          <h3 className="h3">Comunidad</h3>
          <p>Este año me metí a dos hackatones y conocí a gente que construye cosas: aprendí a presentar una idea en pocas horas y a trabajar con personas que no conocía.</p>
          <ul className="comunidad-filas">
            <li><span className="mono">NextCraft 2026</span> Hackathon internacional, equipo de 4. Track «Out of the box». Proyecto: Rastro. Hice networking con programadores guatemaltecos en TEC, zona 4.</li>
            <li><span className="mono">Build and Pitch 2026</span> Universidad del Valle de Guatemala, zona 15. 12 horas para un MVP y un pitch de 3 minutos. Track «Deep Tech: del paper al producto». Proyecto: AgroAlerta AI, con buena recepción de los mentores.</li>
          </ul>
          <MarcosVacios items={[{}, {}, {}]} />
          <p className="comunidad-pie">Las fotos de los hackatones y del equipo llegan pronto.</p>
        </article>
        <SlotProximamente
          etiqueta={a.slot.etiqueta}
          titulo={a.slot.titulo}
          texto={a.slot.texto}
          items={a.slot.items.map((titulo) => ({ titulo }))}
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
            {rows.map((row, i) => (
              <tr key={row.cat} className={`fila${row.cat === 'TAMBIÉN' ? ' secundaria' : ''}`} style={iVar(i)}>
                <th scope="row" className="mono">{row.cat}</th>
                <td>{row.items}</td>
                <td className="nivel">{row.level}</td>
              </tr>
            ))}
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
              <time className="mono" dateTime={p.date}>{formatDateCorta(p.date)}</time>
              <span className="titulo">{p.title} <span className="flecha" aria-hidden="true">→</span></span>
              <span className="escrito-desc">{p.description}</span>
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
    <Pliego n="08" id="api" etiqueta={a.kicker} labelledBy="api-titulo" reticula className="reticula-api">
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
    <Pliego n="09" id="contacto" etiqueta={c.kicker} labelledBy="contacto-titulo" tema="acento">
      <div className="contenedor contacto">
        <h2 id="contacto-titulo" className="sube h-contacto span-all" data-reveal>
          <span className="linea"><span className="linea-in serif">{c.title}</span></span>
          <span className="barra-titulo" aria-hidden="true" />
        </h2>
        <p className="lead medida span-all">{c.line}</p>
        <p className="nota-margen nota-contacto">Respondo desde Chimaltenango, en español.</p>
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
      </div>
    </Pliego>
  )
}
