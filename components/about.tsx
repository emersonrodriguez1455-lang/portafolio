import { content } from '@/lib/portfolio'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const IC = {
  mind: <svg viewBox="0 0 24 24" {...S}><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M19 5l-2.8 2.8M7.8 16.2 5 19" /></svg>,
  work: <svg viewBox="0 0 24 24" {...S}><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 13h18" /></svg>,
  next: <svg viewBox="0 0 24 24" {...S}><path d="M4 12h14M12 5l7 7-7 7" /></svg>,
  cap: <svg viewBox="0 0 24 24" {...S}><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" /></svg>,
  uni: <svg viewBox="0 0 24 24" {...S}><path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg>,
}

/** Composición: ventana de revisión (diff) + checklist + ciclo pruebo → ajusto → vuelvo a probar. Solo líneas neutras. */
function AiArt() {
  const rows: [string, number, 'c' | 'a' | 'r'][] = [['', 210, 'c'], ['−', 150, 'r'], ['+', 176, 'a'], ['+', 124, 'a'], ['', 222, 'c'], ['', 96, 'c']]
  const checks = ['yo dirijo las decisiones', 'reviso cada cambio antes de aceptarlo', 'pruebo, ajusto y vuelvo a probar']
  const mid = [[515.7, 64, 60], [462, 157, 180], [408.3, 64, 300]]
  return (
    <svg className="ai-svg" viewBox="0 0 560 340" role="img" aria-label="Ilustración: ventana de revisión de cambios, lista de verificación y ciclo de prueba y ajuste">
      <g className="w">
        <rect x="1" y="1" width="358" height="238" rx="16" className="win" />
        <path d="M1 36h358" className="th" />
        {[20, 36, 52].map((x) => <circle key={x} cx={x} cy="18" r="4" className="dot" />)}
        <text x="76" y="22" className="tx">revisión.diff</text>
        {rows.map(([m, w, t], i) => (
          <g key={i} transform={`translate(0 ${60 + i * 26})`}>
            {t === 'a' && <rect x="1" y="-8" width="358" height="24" className="addbg" />}
            {t === 'r' && <rect x="1" y="-8" width="358" height="24" className="rembg" />}
            <text x="20" y="8" className="tx m">{m}</text>
            <rect x="42" y="0" width={w} height="9" rx="4.5" className={t === 'a' ? 'bar hi' : t === 'r' ? 'bar rm' : 'bar'} />
          </g>
        ))}
      </g>
      <g>
        <circle cx="462" cy="95" r="62" className="ring" />
        {[[462, 33], [516, 126], [408, 126]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" className="node" />)}
        <path d="M462 33A62 62 0 0 1 516 126" className="arc" /><path d="M516 126A62 62 0 0 1 408 126" className="arc" /><path d="M408 126A62 62 0 0 1 462 33" className="arc" />
        {mid.map(([x, y, r]) => <path key={r} d="M-5-4L5 0-5 4Z" className="arrow" transform={`translate(${x} ${y}) rotate(${r})`} />)}
        <text x="462" y="99" className="tx mid" textAnchor="middle">ciclo</text>
        <text x="476" y="22" className="tx">pruebo</text>
        <text x="530" y="150" className="tx" textAnchor="middle">ajusto</text>
        <text x="408" y="150" className="tx" textAnchor="middle">vuelvo a probar</text>
      </g>
      <g className="svg-ck">
        <rect x="150" y="178" width="360" height="154" rx="16" className="card" />
        {checks.map((t, i) => (
          <g key={t} transform={`translate(176 ${210 + i * 38})`}>
            <rect x="0" y="-12" width="22" height="22" rx="6" className="cb" />
            <path d="m5.5-1 4 4 7-8" className="ck" />
            <text x="36" y="4" className="tx big">{t}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

const num = (n: string) => <span className="onum" aria-hidden="true">{n}</span>

export function About() {
  const a = content.about
  const [p1, p2, p3, p4] = a.paragraphs
  const edu = a.education.split(/(?<=\.)\s+/)
  const yr = (t: string) => (t.match(/\d{4}/g) ?? []).pop() ?? ''
  return (
    <section className="sec" id="sobre-mi">
      <div className="wrap">
        <div className="head">
          <div><div className="eyebrow">// 02 sobre mí</div><h2>Sobre mí</h2></div>
          <p>Backend primero, con experiencia real en frontend y soporte TI.</p>
        </div>

        <div className="ab2">
          <article className="lead sk">
            <span className="deco" aria-hidden="true">backend</span>
            <i className="lead-glow" aria-hidden="true" />
            <p>{p1}</p>
            <figure className="lead-me">
              <img src="/me/me-bust-300.webp" srcSet="/me/me-bust-220.webp 220w, /me/me-bust-300.webp 300w, /me/me-bust.webp 520w" sizes="(max-width:820px) 124px, min(290px, 29vw)" alt="Emerson Sontay" width={260} height={307} loading="lazy" decoding="async" />
            </figure>
            <div className="lead-cap" aria-hidden="true"><b>Emerson Sontay</b><span>Chimaltenango, GT</span></div>
          </article>

          <div className="trio">
            <div className="gw">{num('01')}<article className="gcard sk">
              <span className="gi">{IC.mind}</span>
              <div className="lbl2">// cómo pienso</div>
              <p>{p2}</p>
              <div className="steps" aria-hidden="true">{['hablar', 'diseñar', 'probar', 'mejorar'].map((t, i) => <span key={t} className="stp">{i > 0 && <i>→</i>}<b>{t}</b></span>)}</div>
            </article></div>
            <div className="gw">{num('02')}<article className="gcard sk">
              <span className="gi">{IC.work}</span>
              <div className="lbl2">// práctica profesional</div>
              <p>{p3}</p>
              <div className="stats" aria-hidden="true">
                <span><b>2</b>sistemas internos</span><span><b>13</b>áreas con actas</span><span><b>2026</b>ago · sep</span>
              </div>
            </article></div>
            <div className="gw">{num('03')}<article className="gcard sk">
              <span className="gi">{IC.next}</span>
              <div className="lbl2">// hacia dónde voy</div>
              <p>{p4}</p>
              <div className="steps tags" aria-hidden="true">{['Node.js', 'Express', 'APIs REST', 'SQL'].map((t) => <span key={t}>{t}</span>)}</div>
            </article></div>
          </div>

          <article className="ai sk">
            <span className="deco" aria-hidden="true">IA</span>
            <div className="ai-art">
              <div className="ai-crop"><AiArt /></div>
              <ul className="ai-ck">{['yo dirijo las decisiones', 'reviso cada cambio antes de aceptarlo', 'pruebo, ajusto y vuelvo a probar'].map((t) => <li key={t}><i /><span>{t}</span></li>)}</ul>
            </div>
            <div className="ai-tx">
              <div className="lbl2">// inteligencia artificial</div>
              <h3>{content.ai.title}</h3>
              <p>{content.ai.text}</p>
            </div>
          </article>

          <div className="edu">
            <div className="lbl2 edl">// estudios</div>
            <div className="edgrid">
              {edu.map((t, i) => (
                <div className="gw" key={t}>
                  <span className="yr" aria-hidden="true">{yr(t)}</span>
                  <article className="gcard sk ed">
                    <span className="gi">{i === 0 ? IC.cap : IC.uni}</span>
                    <p>{t}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
