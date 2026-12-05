import content from '@/content/content.json'

/** Ícono local de una tecnología: [archivo en /icons, se muestra en blanco]. */
export const TECH_ICONS: Record<string, [string, boolean]> = {
  React: ['react', false],
  Vite: ['vitejs', false],
  'Tailwind CSS': ['tailwindcss', false],
  Tailwind: ['tailwindcss', false],
  'Consumo de API REST': ['@api', true],
  'API REST': ['@api', true],
  Playwright: ['@check', true],
  'API Laravel': ['laravel', false],
  TypeScript: ['typescript', false],
  FastAPI: ['fastapi', false],
  PyTorch: ['pytorch', false],
  SQLite: ['sqlite', false],
}

export type Flow = [string, string][]

export type ProjectView = {
  id: string
  title: string
  short: string
  status: string
  live: boolean
  summary: string
  chips: string[]
  img: { light: string; dark?: string; alt: string }
  amb: { light: string; dark?: string }
  tone?: 'dim'
  demoUrl: string | null
  repoUrl: string | null
  video: { src: string; poster: string; description?: string } | null
  flow: Flow
  sections: { title: string; text?: string; list?: string[] }[]
  /** Nombre largo (con el hackathon) y lista completa de tecnologías, para la página propia. */
  fullTitle: string
  technologies: string[]
  /** Imagen 1200×630 para compartir (Open Graph). */
  og: string
}

/** Ruta de la página propia de un proyecto. */
export const projectPath = (id: string) => `/proyectos/${id}`

type Extra = Omit<ProjectView, 'title' | 'summary' | 'demoUrl' | 'repoUrl' | 'video' | 'sections' | 'id' | 'fullTitle' | 'technologies' | 'og'> & { chips: string[] }

// Datos visuales de cada proyecto. Los textos, enlaces y videos salen de content.json.
const EXTRA: Record<string, Extra> = {
  'tickets-tic': {
    short: 'Sistema de Tickets TIC',
    status: 'Presentado · previsto para toda la empresa',
    live: false,
    chips: ['React', 'Vite', 'Tailwind CSS', 'API REST'],
    img: { light: '/projects/tickets-light.webp', dark: '/projects/tickets-dark.webp', alt: 'Bandeja del sistema de tickets, con tarjetas ordenadas por prioridad y estado. Datos ficticios' },
    amb: { light: '#7fb2d9', dark: '#c79a3a' },
    flow: [
      ['Ticket', 'prioridad y adjuntos'],
      ['Técnico', 'chat y seguimiento'],
      ['Resuelto', 'métricas por área'],
    ],
  },
  'formatos-tic': {
    short: 'Sistema de Formatos TIC',
    status: 'En uso en el área de TIC',
    live: true,
    chips: ['React', 'Vite', 'Tailwind CSS', 'API Laravel'],
    img: { light: '/projects/formatos-light.webp', dark: '/projects/formatos-dark.webp', alt: 'Pantalla "Nueva acta" del sistema de formatos, con entrega y devolución de equipo. Datos ficticios' },
    amb: { light: '#8fb4d6', dark: '#5d7a70' },
    flow: [
      ['Acta', 'entrega o devolución'],
      ['Firma', 'firma en pantalla'],
      ['PDF', 'historial y CSV'],
    ],
  },
  'agroalerta-ai': {
    short: 'AgroAlerta AI',
    status: 'Hackathon Build and Pitch · 2026',
    live: false,
    chips: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'PyTorch', 'SQLite'],
    img: { light: '/projects/agroalerta-ai.webp', alt: 'Pantalla "Nuevo diagnóstico" de AgroAlerta AI: carga de una foto de hoja de café' },
    amb: { light: '#8fa2c4' },
    flow: [
      ['Foto', 'hoja de café'],
      ['Clasificación', 'modelo publicado'],
      ['Inspección', 'por finca y parcela'],
    ],
  },
  rastro: {
    short: 'Rastro',
    status: 'Hackathon NextCraft · 2026',
    live: false,
    chips: ['@users:Equipo de 4', '@idea:Ideación', '@pin:Mapa'],
    img: { light: '/projects/rastro.webp', alt: 'Mapa de Rastro, con retos de foto marcados en lugares de la ciudad' },
    amb: { light: '#d99a62' },
    tone: 'dim',
    flow: [
      ['Reto', 'foto, audio o video'],
      ['Mapa', 'recorrido a pie'],
      ['Galería', 'lo que capturas'],
    ],
  },
}

export const PROJECTS: ProjectView[] = content.projects.map((p) => {
  const e = EXTRA[p.id]
  const v = p.video as { show: boolean; src?: string; poster?: string; description?: string }
  return {
    ...e,
    id: p.id,
    title: e.short,
    summary: p.summary,
    demoUrl: p.demoUrl ?? null,
    repoUrl: p.repoUrl ?? null,
    video: v.show && v.src ? { src: v.src, poster: v.poster ?? p.image.src, description: v.description } : null,
    sections: p.sections as ProjectView['sections'],
    fullTitle: p.title,
    technologies: p.technologies ?? [],
    og: `/og/proyectos/${p.id}.jpg`,
  }
})

export const site = content.site
export { content }
