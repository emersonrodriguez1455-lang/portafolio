type Group = { title: string; items: string[]; note?: string }

/* Logos monocromos (Simple Icons) que se tiñen con el color de la categoría */
const LOGO: Record<string, string> = {
  HTML5: 'html5', CSS3: 'css3', Vite: 'vite', Postman: 'postman', SQLite: 'sqlite', Supabase: 'supabase',
  phpMyAdmin: 'phpmyadmin', PowerShell: 'powershell', Playwright: 'playwright', Render: 'render',
  Docker: 'docker', 'GitHub Actions': 'githubactions', 'Ubuntu Server': 'ubuntu',
}

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ICON: Record<string, { c: string; d: React.ReactNode }> = {
  Frontend: { c: 'var(--accent)', d: <><rect x="3" y="4" width="18" height="14" rx="2.5" /><path d="M3 9h18M8 21h8M12 18v3" /></> },
  Backend: { c: 'var(--violet)', d: <><rect x="3" y="4" width="18" height="6.5" rx="2" /><rect x="3" y="13.5" width="18" height="6.5" rx="2" /><path d="M7 7.25h.01M7 16.75h.01" /></> },
  'Bases de datos': { c: 'var(--amber)', d: <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></> },
  Herramientas: { c: 'var(--coral)', d: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /> },
  Despliegue: { c: 'var(--accent)', d: <><path d="M12 15l-3-1c-1-4 1-8 5-10 4-1.5 6-1 6-1s.5 2-1 6c-2 4-6 6-10 5zM9 14l-4 1 1-4M12 15l1 3.5 3.5-1" /><circle cx="15.5" cy="8.5" r="1.2" /></> },
  'Visto en la práctica': { c: 'var(--violet)', d: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
}

/** "Backend (en estudio, nivel inicial)" -> título + subtítulo; "PowerShell (comandos básicos)" -> chip + aclaración */
const split = (t: string) => {
  const m = t.match(/^(.*?)\s*\((.*)\)\s*$/)
  return m ? { main: m[1], sub: m[2] } : { main: t, sub: '' }
}

/** Resto de habilidades: una sola tarjeta de vidrio, una fila compacta por categoría. */
export function AlsoSkills({ groups }: { groups: Group[] }) {
  return (
    <div className="alsow">
      <i className="ag a1" aria-hidden="true" /><i className="ag a2" aria-hidden="true" /><i className="ag a3" aria-hidden="true" />
      <div className="also" role="list">
        {groups.map((g) => {
          const t = split(g.title)
          const ic = ICON[t.main] ?? ICON.Frontend
          return (
            <div className="arow" role="listitem" key={g.title} style={{ ['--c' as string]: ic.c }}>
              <div className="ahead">
                <span className="aico"><svg viewBox="0 0 24 24" aria-hidden="true" {...P}>{ic.d}</svg></span>
                <div className="atx">
                  <div className="at">{t.main}</div>
                  {t.sub && <div className="as">{t.sub}</div>}
                </div>
              </div>
              <div className="abody">
                <div className="aitems">
                  {g.items.map((it) => {
                    const s = split(it)
                    const logo = LOGO[s.main]
                    return (
                      <span className="ach" key={it}>
                        {logo && <i className="lg" style={{ ['--m' as string]: `url(/icons/si/${logo}.svg)` }} aria-hidden="true" />}
                        {s.main}
                        {s.sub && <small>{s.sub}</small>}
                      </span>
                    )
                  })}
                </div>
                {g.note && <div className="anote">{g.note}</div>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
