import { content, site } from '@/lib/portfolio'
import { Glyph } from '@/components/icons'
import { Heatmap } from '@/components/heatmap'
import { BP_NODE, BP_PG, BP_SQL, BP_TI, TEX_LAYERS } from '@/components/blueprints'

export function Nav() {
  return (
    <nav aria-label="Principal">
      <a className="logo" href="#top">Emerson<b>.</b>dev</a>
      <div className="links">
        {content.nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </div>
      <a className="cv" href={site.cvUrl} download>{Glyph.download}<span>Descargar&nbsp;</span>CV</a>
    </nav>
  )
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="glow a" /><div className="glow b" />
      <div className="wrap hero-grid">
        <div>
          <div className="kicker"><i>~/emerson</i> <span>$ whoami</span></div>
          <h1><span className="l1">Emerson</span><span className="l2"><span className="nm">Sontay</span></span></h1>
          <div className="role">Desarrollador Junior<span>·</span>Backend</div>
          <p className="intro">{content.hero.summary}</p>
          <div className="cta">
            <a className="btn primary" href={site.cvUrl} download>{Glyph.download}Descargar CV</a>
            <a className="btn ghost" href="#proyectos">Ver proyectos&nbsp;↓</a>
          </div>
        </div>
        <div className="art">
          <div className="term">
            <div className="bar"><i /><i /><i /><span>server.js</span></div>
            <pre>
              <span className="ln">1</span><span className="k">import</span> <span className="f">express</span> <span className="k">from</span> <span className="s">&apos;express&apos;</span>;{'\n'}
              <span className="ln">2</span><span className="k">const</span> <span className="f">app</span> = <span className="f">express</span>();{'\n'}
              <span className="ln">3</span>{'\n'}
              <span className="ln">4</span><span className="f">app</span>.<span className="f">get</span>(<span className="s">&apos;/tickets&apos;</span>, <span className="k">async</span> (<span className="f">req</span>, <span className="f">res</span>) =&gt; {'{'}{'\n'}
              <span className="ln">5</span>  <span className="k">const</span> <span className="f">rows</span> = <span className="k">await</span> <span className="f">sql</span><span className="s">`SELECT * FROM tickets`</span>;{'\n'}
              <span className="ln">6</span>  <span className="f">res</span>.<span className="f">json</span>(<span className="f">rows</span>){'\n'}
              <span className="ln">7</span>{'})'}
            </pre>
            <div className="prompt"><b>$</b> node server.js<span className="cursor" /></div>
          </div>
          <Heatmap />
        </div>
      </div>
    </section>
  )
}

const MQ: [string, boolean, string][] = [
  ['javascript', false, 'JavaScript'], ['nodejs', true, 'Node.js'], ['express', true, 'Express'], ['', false, 'SQL'],
  ['react', false, 'React'], ['tailwindcss', false, 'Tailwind CSS'], ['postgresql', false, 'PostgreSQL'], ['mysql', false, 'MySQL'],
  ['git', false, 'Git'], ['github', true, 'GitHub'], ['vercel', true, 'Vercel'], ['', false, 'Soporte TI'],
]
export function Marquee() {
  const items = MQ.map(([src, inv, name], i) => (
    <span key={i} style={{ display: 'contents' }}>
      <span className="item">{src && <img src={`/icons/${src}.svg`} alt="" className={inv ? 'inv' : ''} width={22} height={22} />}{name}</span>
      <span className="dot" />
    </span>
  ))
  return <div className="marquee" aria-hidden="true"><div className="track">{items}{items}</div></div>
}

export function About() {
  const a = content.about
  return (
    <section className="sec" id="sobre-mi">
      <div className="wrap">
        <div className="head">
          <div><div className="eyebrow">// 02 sobre mí</div><h2>Sobre mí</h2></div>
          <p>Backend primero, con experiencia real en frontend y soporte TI.</p>
        </div>
        <div className="about">
          <div className="ab-main">
            {a.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="ab-side">
            <div className="ab-card">
              <div className="lbl">// {content.ai.title.toLowerCase()}</div>
              <p>{content.ai.text}</p>
            </div>
            <div className="ab-card">
              <div className="lbl">// estudios</div>
              <p>{a.education}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const tex = (svg = '') => ({ __html: svg ? TEX_LAYERS + svg : '' })
export function Skills() {
  const extraGroups = content.skills.groups.filter((g) => !['Trabajo con IA'].includes(g.title))
  return (
    <section className="sec" id="habilidades">
      <div className="wrap">
        <div className="head">
          <div><div className="eyebrow">// 03 habilidades</div><h2>Habilidades</h2></div>
          <p>Con lo que trabajo y con lo que estoy profundizando. Backend primero.</p>
        </div>
        <div className="bento">
          <div className="tile big t-node">
            <div className="tex big" dangerouslySetInnerHTML={tex(BP_NODE)} />
            <img className="ico inv" src="/icons/nodejs.svg" alt="" width={96} height={96} />
            <div className="name"><b>Node.js</b>Backend · Express · APIs REST<small>en estudio · nivel inicial</small></div>
            <span className="ghostname">API</span>
          </div>
          <div className="tile t-js"><div className="tex" /><img className="ico" src="/icons/javascript.svg" alt="" width={42} height={42} /><div className="name">JavaScript</div></div>
          <div className="tile t-ex"><div className="tex" /><img className="ico inv" src="/icons/express.svg" alt="" width={42} height={42} /><div className="name">Express</div></div>
          <div className="tile sql"><div className="tex big" dangerouslySetInnerHTML={tex(BP_SQL)} /><div className="big-txt">SQL</div><code>SELECT * FROM skills;</code></div>
          <div className="tile t-react"><div className="tex" /><img className="ico" src="/icons/react.svg" alt="" width={42} height={42} /><div className="name">React</div></div>
          <div className="tile t-tw"><div className="tex" /><img className="ico" src="/icons/tailwindcss.svg" alt="" width={42} height={42} /><div className="name">Tailwind CSS</div></div>
          <div className="tile t-pg"><div className="tex big" dangerouslySetInnerHTML={tex(BP_PG)} /><img className="ico" src="/icons/postgresql.svg" alt="" width={72} height={72} /><div className="name">PostgreSQL<small>base de datos · nivel básico</small></div><span className="ghostname">PG</span></div>
          <div className="tile t-mysql"><div className="tex" /><img className="ico" src="/icons/mysql.svg" alt="" width={42} height={42} /><div className="name">MySQL</div></div>
          <div className="tile t-git"><div className="tex" /><img className="ico" src="/icons/git.svg" alt="" width={42} height={42} /><div className="name">Git</div></div>
          <div className="tile t-gh"><div className="tex" /><img className="ico inv" src="/icons/github.svg" alt="" width={42} height={42} /><div className="name">GitHub</div></div>
          <div className="tile t-vc"><div className="tex" /><img className="ico inv" src="/icons/vercel.svg" alt="" width={42} height={42} /><div className="name">Vercel</div></div>
          <div className="tile ti">
            <div className="tex big" dangerouslySetInnerHTML={tex(BP_TI)} />
            {Glyph.headset}
            <div><div className="t1">Soporte TI</div><div className="t2">Inventario de equipos, actas de entrega, trato con usuarios y limpieza preventiva.</div></div>
          </div>
        </div>
        <div className="also">
          {extraGroups.map((g) => (
            <div className="grp" key={g.title}>
              <div className="lbl">{g.title}</div>
              <div className="items">{g.items.map((it) => <span key={it}>{it}</span>)}</div>
              {'note' in g && g.note && <div className="note">{g.note as string}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="glow" />
      <div className="wrap">
        <div className="cc">
          <div className="eyebrow">// 04 contacto</div>
          <h2>¿Hablamos?</h2>
          <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="sub">Escríbeme por correo, WhatsApp o LinkedIn, lo que te quede más cómodo. Te respondo lo antes posible.</p>
          <div className="btns">
            <a className="btn primary" href={`mailto:${site.email}`}>{Glyph.mail}Escribir correo</a>
            <a className="btn ghost" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer"><img className="ico" src="/icons/whatsapp.svg" alt="" width={18} height={18} />WhatsApp</a>
            <a className="btn ghost" href={site.githubUrl} target="_blank" rel="noopener noreferrer"><img className="ico" src="/icons/github.svg" alt="" width={18} height={18} />GitHub</a>
            <a className="btn ghost" href={site.linkedinUrl} target="_blank" rel="noopener noreferrer"><img className="ico" src="/icons/linkedin.svg" alt="" width={18} height={18} />LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap meta"><span>© 2026 {site.fullName}</span><span>{site.location}</span></div>
      <div className="big" aria-hidden="true">Emerson Sontay</div>
    </footer>
  )
}
