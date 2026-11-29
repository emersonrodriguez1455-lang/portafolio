import { content, site, PROJECTS } from '@/lib/portfolio'
import { Glyph } from '@/components/icons'
import { Heatmap } from '@/components/heatmap'
import { AlsoSkills } from '@/components/also-skills'
export { Nav } from '@/components/nav'
export { About } from '@/components/about'
import { BP_NODE, BP_PG, BP_SQL, BP_TI, TEX_LAYERS } from '@/components/blueprints'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="glow a" /><div className="glow b" />
      <div className="wrap hero-grid">
        <div>
          <div className="kicker"><i>~/emerson</i> <span>$ whoami</span></div>
          <div className="h1w">
            <h1><span className="l1">Emerson</span><span className="l2"><span className="nm">Sontay</span></span></h1>
            <span className="me-chip"><img src="/me/me-chip.webp" alt="Emerson Sontay" width={120} height={120} decoding="async" /></span>
          </div>
          <div className="role">Desarrollador Junior<span>·</span>Backend</div>
          <p className="intro">{content.hero.summary}</p>
          <div className="cta">
            <a className="btn primary" href={site.cvUrl} download>{Glyph.download}Descargar CV</a>
            <a className="btn ghost" href="#proyectos">Ver proyectos&nbsp;↓</a>
          </div>
          <div className="factsw">
            <i className="fg f1" aria-hidden="true" /><i className="fg f2" aria-hidden="true" />
            <div className="facts" aria-label="Datos rápidos">
              <div><b>{PROJECTS.length}</b><span>proyectos</span></div>
              <div><b>GT</b><span>{site.location.split(',')[0]}</span></div>
              <div><b>Jr</b><span>Backend</span></div>
            </div>
          </div>
        </div>
        <div className="art">
          <div className="term">
            <div className="bar"><i /><i /><i /><span>server.js</span></div>
            <pre>
              <span className="ln">1</span><span className="k">import</span> <span className="f">express</span> <span className="k">from</span> <span className="s">&apos;express&apos;</span>;{'\n'}
              <span className="ln">2</span><span className="k">const</span> <span className="f">app</span> = <span className="f">express</span>();{'\n'}
              <span className="ln">3</span>{'\n'}
              <span className="ln">4</span><span className="f">app</span>.<span className="f">get</span>(<span className="s">&apos;/tickets&apos;</span>, (<span className="f">req</span>, <span className="f">res</span>) =&gt; {'{'}{'\n'}
              <span className="ln">5</span>  <span className="k">const</span> <span className="f">rows</span> = <span className="f">db</span>.<span className="f">tickets</span>();{'\n'}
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

const tex = (svg = '') => ({ __html: svg ? TEX_LAYERS + svg : '' })
export function Skills() {
  // lo que ya es una tarjeta con ícono en el bento no se repite en la lista
  // Todo lo que ya es tarjeta con icono en el bento (o está dicho en ella) no se repite abajo.
  const SHOWN = new Set(['JavaScript', 'SQL', 'React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'Git', 'GitHub', 'Vercel', 'API REST y JSON'])
  const extraGroups = content.skills.groups
    .filter((g) => g.title !== 'Trabajo con IA' && g.title !== 'Soporte TI')
    .map((g) => ({ ...g, items: g.items.filter((i) => !SHOWN.has(i)) }))
    .filter((g) => g.items.length)
    .reduce<typeof content.skills.groups>((acc, g) => {
      // "Lenguajes" y "Frameworks y frontend" quedaron con 2 cosas cada uno: se juntan
      if (g.title === 'Frameworks y frontend') {
        const l = acc.find((x) => x.title === 'Lenguajes')
        if (l) { l.title = 'Frontend'; l.items = [...l.items, ...g.items]; return acc }
      }
      acc.push({ ...g, items: [...g.items] })
      return acc
    }, [])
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
            <img className="ico inv" loading="lazy" decoding="async" src="/icons/nodejs.svg" alt="" width={96} height={96} />
            <div className="name"><b>Node.js</b>Backend · Express · APIs REST<small>en estudio · nivel inicial</small></div>
            <span className="ghostname">API</span>
          </div>
          <div className="tile t-js"><div className="tex" /><img className="ico" loading="lazy" decoding="async" src="/icons/javascript.svg" alt="" width={42} height={42} /><div className="name">JavaScript</div></div>
          <div className="tile t-ex"><div className="tex" /><img className="ico inv" loading="lazy" decoding="async" src="/icons/express.svg" alt="" width={42} height={42} /><div className="name">Express</div></div>
          <div className="tile sql"><div className="tex big" dangerouslySetInnerHTML={tex(BP_SQL)} /><div className="big-txt">SQL</div><code>SELECT * FROM skills;</code></div>
          <div className="tile t-react"><div className="tex" /><img className="ico" loading="lazy" decoding="async" src="/icons/react.svg" alt="" width={42} height={42} /><div className="name">React</div></div>
          <div className="tile t-tw"><div className="tex" /><img className="ico" loading="lazy" decoding="async" src="/icons/tailwindcss.svg" alt="" width={42} height={42} /><div className="name">Tailwind CSS</div></div>
          <div className="tile t-pg"><div className="tex big" dangerouslySetInnerHTML={tex(BP_PG)} /><img className="ico" loading="lazy" decoding="async" src="/icons/postgresql.svg" alt="" width={72} height={72} /><div className="name">PostgreSQL<small>base de datos · nivel básico</small></div><span className="ghostname">PG</span></div>
          <div className="tile t-mysql"><div className="tex" /><img className="ico" loading="lazy" decoding="async" src="/icons/mysql.svg" alt="" width={42} height={42} /><div className="name">MySQL</div></div>
          <div className="tile t-git"><div className="tex" /><img className="ico" loading="lazy" decoding="async" src="/icons/git.svg" alt="" width={42} height={42} /><div className="name">Git</div></div>
          <div className="tile t-gh"><div className="tex" /><img className="ico inv" loading="lazy" decoding="async" src="/icons/github.svg" alt="" width={42} height={42} /><div className="name">GitHub</div></div>
          <div className="tile t-vc"><div className="tex" /><img className="ico inv" loading="lazy" decoding="async" src="/icons/vercel.svg" alt="" width={42} height={42} /><div className="name">Vercel</div></div>
          <div className="tile ti">
            <div className="tex big" dangerouslySetInnerHTML={tex(BP_TI)} />
            {Glyph.headset}
            <div><div className="t1">Soporte TI</div><div className="t2">Inventario de equipos, actas de entrega, trato con usuarios, resolución de problemas y limpieza preventiva.</div></div>
          </div>
        </div>
        <AlsoSkills groups={extraGroups} />
      </div>
    </section>
  )
}

export function Contact() {
  const soc: [string, string, string, boolean][] = [
    ['WhatsApp', site.whatsappUrl, '/icons/whatsapp.svg', true],
    ['LinkedIn', site.linkedinUrl, '/icons/linkedin.svg', true],
    ['GitHub', site.githubUrl, '/icons/github.svg', true],
  ]
  return (
    <section className="contact" id="contacto">
      <div className="glow" />
      <div className="wrap">
        <div className="ccw">
        <span className="deco" aria-hidden="true">hola</span>
        <i className="cg" aria-hidden="true" />
        <div className="cc sk">
          <div className="cc-l">
            <div className="eyebrow">// 04 contacto</div>
            <h2>¿Hablamos?</h2>
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="sub">Escríbeme por correo, WhatsApp o LinkedIn, lo que te quede más cómodo. Te respondo lo antes posible.</p>
          </div>
          <div className="cc-r">
            <a className="btn primary" href={`mailto:${site.email}`}>{Glyph.mail}Escribir correo</a>
            <a className="btn ghost" href={site.cvUrl} download>{Glyph.download}Descargar CV</a>
            <div className="socials" role="group" aria-label="Redes">
              {soc.map(([n, u, i]) => (
                <a key={n} className="soc" href={u} target="_blank" rel="noopener noreferrer"><img className="ico" src={i} alt="" width={22} height={22} /><span>{n}</span></a>
              ))}
            </div>
          </div>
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
