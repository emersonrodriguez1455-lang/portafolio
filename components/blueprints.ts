/** Dibujos técnicos (trazo fino, estilo plano) para las cajas grandes de Habilidades. */
export const BP_NODE = `<svg class="bp" viewBox="0 0 300 176" aria-hidden="true">
<rect class="f" x="4" y="70" width="64" height="32" rx="6"/><rect x="4" y="70" width="64" height="32" rx="6"/><text x="16" y="90">router</text>
<path d="M68 86h30M98 22v128"/><circle cx="98" cy="86" r="2.4" fill="currentColor"/>
<path d="M98 22h34M98 86h34M98 150h34"/><path d="M132 18l5 4-5 4zM132 82l5 4-5 4zM132 146l5 4-5 4z" fill="currentColor" stroke="none"/>
<rect class="f" x="140" y="8" width="150" height="28" rx="6"/><rect x="140" y="8" width="150" height="28" rx="6"/><text x="150" y="26">GET /api/tickets</text><text x="262" y="26">200</text>
<rect class="f" x="140" y="72" width="150" height="28" rx="6"/><rect x="140" y="72" width="150" height="28" rx="6"/><text x="150" y="90">POST /api/tickets</text><text x="262" y="90">201</text>
<rect class="f" x="140" y="136" width="150" height="28" rx="6"/><rect x="140" y="136" width="150" height="28" rx="6"/><text x="150" y="154">GET /api/equipos/:id</text>

</svg>`
export const BP_SQL = `<svg class="bp" viewBox="0 0 340 124" aria-hidden="true">
<g><rect class="f" x="6" y="8" width="88" height="62" rx="5"/><rect x="6" y="8" width="88" height="62" rx="5"/><path d="M6 26h88M16 38h34M16 49h46M16 60h28"/><text x="14" y="21">equipos</text><text x="66" y="42">PK</text></g>
<g><rect class="f" x="126" y="52" width="88" height="62" rx="5"/><rect x="126" y="52" width="88" height="62" rx="5"/><path d="M126 70h88M136 82h40M136 93h50M136 104h30"/><text x="134" y="65">usuarios</text><text x="186" y="86">PK</text></g>
<g><rect class="f" x="246" y="8" width="88" height="62" rx="5"/><rect x="246" y="8" width="88" height="62" rx="5"/><path d="M246 26h88M256 38h38M256 49h48M256 60h26"/><text x="254" y="21">actas</text><text x="306" y="42">FK</text></g>
<path d="M94 40h16v33h16M214 83h16V40h16"/>
<path d="M94 34v12M126 67l-8 6 8 6M126 73h-8M246 40l-8-6M246 40l-8 6M246 34v12"/>
<circle cx="110" cy="40" r="2.2" fill="currentColor"/><circle cx="230" cy="83" r="2.2" fill="currentColor"/>
<text x="112" y="32">1</text><text x="226" y="100">N</text>
</svg>`
export const BP_PG = `<svg class="bp" viewBox="0 0 176 130" aria-hidden="true">
<rect class="f" x="58" y="4" width="60" height="22" rx="5"/><rect x="58" y="4" width="60" height="22" rx="5"/><text x="70" y="19">B-tree</text>
<path d="M88 26v14M26 40h124M26 40v18M88 40v18M150 40v18"/>
<g><rect class="f" x="4" y="58" width="44" height="20" rx="4"/><rect x="4" y="58" width="44" height="20" rx="4"/><rect class="f" x="66" y="58" width="44" height="20" rx="4"/><rect x="66" y="58" width="44" height="20" rx="4"/><rect class="f" x="128" y="58" width="44" height="20" rx="4"/><rect x="128" y="58" width="44" height="20" rx="4"/></g>

</svg>`
export const BP_TI = `<svg class="bp" viewBox="0 0 470 124" aria-hidden="true">
<g><rect x="6" y="6" width="52" height="34" rx="4" class="f"/><rect x="6" y="6" width="52" height="34" rx="4"/><path d="M32 40v10M20 50h24"/></g>
<g><rect x="6" y="76" width="52" height="34" rx="4" class="f"/><rect x="6" y="76" width="52" height="34" rx="4"/><path d="M32 110v10M20 120h24"/></g>
<path d="M58 23h46v39h22M58 93h46V62"/>
<g><rect x="126" y="46" width="116" height="32" rx="5" class="f"/><rect x="126" y="46" width="116" height="32" rx="5"/><path d="M140 56v12M158 56v12M176 56v12M194 56v12" /><rect x="136" y="55" width="8" height="8" /><rect x="154" y="55" width="8" height="8"/><rect x="172" y="55" width="8" height="8"/><rect x="190" y="55" width="8" height="8"/><circle cx="224" cy="62" r="3"/></g>
<path d="M242 62h40"/><circle cx="262" cy="62" r="2.2" fill="currentColor"/>
<g><rect x="282" y="22" width="76" height="22" rx="4" class="f"/><rect x="282" y="22" width="76" height="22" rx="4"/><rect x="282" y="50" width="76" height="22" rx="4" class="f"/><rect x="282" y="50" width="76" height="22" rx="4"/><rect x="282" y="78" width="76" height="22" rx="4" class="f"/><rect x="282" y="78" width="76" height="22" rx="4"/><circle cx="294" cy="33" r="2.4"/><circle cx="294" cy="61" r="2.4"/><circle cx="294" cy="89" r="2.4"/><path d="M308 33h38M308 61h38M308 89h38"/></g>
<path d="M358 61h30M388 61a24 24 0 0 1 24-24" class="d"/>
<path d="M412 38a14 14 0 0 1 4-24a18 18 0 0 1 34 4a12 12 0 0 1 8 22z" class="f"/><path d="M412 38a14 14 0 0 1 4-24a18 18 0 0 1 34 4a12 12 0 0 1 8 22z"/>
<text x="62" y="14">pc-01</text><text x="62" y="84">pc-02</text><text x="140" y="94">switch</text><text x="296" y="116">servidor</text><text x="418" y="58">red</text>
</svg>`
export const TEX_LAYERS = '<i class="dots"></i><i class="glow"></i>'

/** Flujo del sistema en escalera (para el panel del proyecto). */
export function flowSVG(steps: [string, string][]) {
  const X = [14, 76, 138], Y = [26, 104, 182], W = 158, H = 48
  let s = '<svg viewBox="0 0 330 262" role="img" aria-label="Flujo del sistema">'
  s += '<g class="th"><circle cx="272" cy="62" r="40"/><circle cx="272" cy="62" r="27" stroke-dasharray="3 4"/><path d="M272 12v100M222 62h100"/>' +
    '<path d="M322 140v110M318 140h8M318 170h8M318 200h8M318 230h8M318 250h8"/><path d="M6 12h10M6 12v10M324 12h-10M324 12v10"/></g>'
  steps.forEach(([t, sub], i) => {
    const x = X[i], y = Y[i]
    if (i > 0) {
      const px = X[i - 1] + 24, py = Y[i - 1] + H, cy = y + H / 2
      s += `<path class="l" d="M${px} ${py}V${cy}H${x - 1}"/><path class="ar" d="M${x} ${cy}l-7 -4v8z"/><circle cx="${px}" cy="${py}" r="2.4" class="ar"/>`
    }
    s += `<rect class="n" x="${x}" y="${y}" width="${W}" height="${H}" rx="9"/>` +
      `<text class="t3" x="${x + 12}" y="${y + 15}">0${i + 1}</text>` +
      `<text class="t1" x="${x + 34}" y="${y + 22}">${t}</text>` +
      `<text class="t2" x="${x + 12}" y="${y + 38}">${sub}</text>`
  })
  return s + '</svg>'
}
