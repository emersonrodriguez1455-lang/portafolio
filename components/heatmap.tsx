import { site } from '@/lib/portfolio'

type Day = { date: string; count: number; level: number }
const USER = site.githubUrl.split('/').filter(Boolean).pop()!

/** Contribuciones reales de GitHub (API pública), se actualiza una vez al día. Si falla, no se muestra. */
export async function Heatmap() {
  let days: Day[] = []
  let total = 0
  try {
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, { next: { revalidate: 86400 } })
    if (!r.ok) return null
    const d = (await r.json()) as { total: { lastYear: number }; contributions: Day[] }
    days = d.contributions
    total = d.total.lastYear
  } catch {
    return null
  }
  if (!days.length || !total) return null
  // últimas 26 semanas, alineadas al domingo
  const last = days.slice(-26 * 7 - 7)
  const firstSunday = last.findIndex((x) => new Date(x.date + 'T12:00:00Z').getUTCDay() === 0)
  const grid = last.slice(firstSunday)
  const cols: Day[][] = []
  for (let i = 0; i < grid.length; i += 7) cols.push(grid.slice(i, i + 7))
  const half = grid.reduce((a, x) => a + x.count, 0)
  return (
    <a className="heat" href={site.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${half} contribuciones en GitHub en el último medio año`}>
      <div className="top">
        <span className="t">contribuciones en GitHub · último medio año</span>
        <span className="tag">{half} en 6 meses</span>
      </div>
      <div className="hm">
        {cols.map((c, i) => (
          <div className="col" key={i}>
            {c.map((x) => <div key={x.date} className={`d${x.level ? ' l' + x.level : ''}`} title={`${x.date}: ${x.count}`} />)}
          </div>
        ))}
      </div>
      <div className="legend">menos <span className="d" /><span className="d l1" /><span className="d l2" /><span className="d l3" /><span className="d l4" /> más</div>
    </a>
  )
}
