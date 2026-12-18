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
  'Next.js': ['react', false],
  'Node.js': ['nodejs', false],
  Express: ['express', false],
  PostgreSQL: ['postgresql', false],
  MySQL: ['mysql', false],
  Git: ['git', false],
  GitHub: ['github', false],
  Render: ['@cloud', true],
  Vercel: ['vercel', false],
}

export type Flow = [string, string][]

export type ProjectView = {
  id: string
  title: string
  short: string
  status: string
  live: boolean
  summary: string
  shortRole: string
  problem: string
  contribution: string
  year: string
  swatch: string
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
  /** Capturas del sistema móvil (solo proyectos que las definen en content.json). */
  mobileShowcase?: MobileShowcase | null
  /** Enlaces propios de AgroAlerta AI: landing publicada y descarga del APK. */
  landingUrl?: string | null
  apkUrl?: string | null
  /** Caso visual: capturas reales del flujo con problema, decisión y técnica. */
  caseStudy?: CaseStudy | null
}

export type CaseStudy = {
  title: string
  intro?: string
  steps: { src: string; srcDark?: string; alt: string; title: string; problem: string; decision: string; tech: string }[]
}

export type MobileShowcase = {
  title: string
  intro?: string
  screens: { src: string; alt: string; caption: string }[]
}

/** Ruta de la página propia de un proyecto. */
export const projectPath = (id: string) => `/proyectos/${id}`

type Extra = {
  short: string
  status: string
  live: boolean
  chips: string[]
  img: { light: string; dark?: string; alt: string }
  amb: { light: string; dark?: string }
  tone?: 'dim'
  flow: Flow
  shortRole: string
  swatch: string
  year: string
}

const EXTRA: Record<string, Extra> = {
  'tickets-tic': {
    short: 'Tickets TIC',
    status: 'Presentado · LEGUMEX',
    live: true,
    chips: ['React', 'Vite', 'Tailwind CSS', 'API REST'],
    img: { light: '/projects/tickets-tic-light.webp', dark: '/projects/tickets-tic-dark.webp', alt: 'Bandeja de tickets del sistema de incidencias TIC' },
    amb: { light: '#4a7f2c' },
    flow: [
      ['Ticket', 'prioridad y adjuntos'],
      ['Técnico', 'chat y seguimiento'],
      ['Resuelto', 'métricas por área'],
    ],
    shortRole: 'Gestión de incidencias y soporte técnico',
    swatch: 'light-dark(#2f6b3a, #5ab86b)',
    year: '2026',
  },
  'soporte-ti': {
    short: 'Soporte TI',
    status: 'Práctica, proyecto escolar y freelance',
    live: false,
    chips: ['Mantenimiento preventivo', 'Windows y Office', 'Atención a usuarios', 'Inventario'],
    img: { light: '/projects/soporte-ti-light.webp', dark: '/projects/soporte-ti-dark.webp', alt: 'Resumen visual del soporte TI de Emerson: LEGUMEX, laboratorio del Liceo, Ferretería JEED y equipos personales' },
    amb: { light: '#2b6a78' },
    flow: [
      ['Reporta', 'el usuario describe la falla'],
      ['Diagnóstico', 'hardware o software'],
      ['Solución', 'mantenimiento o instalación'],
      ['Entrega', 'equipo listo y explicado'],
    ],
    shortRole: 'Mantenimiento, diagnóstico y atención a usuarios',
    swatch: 'light-dark(#2b6a78, #6fc0cf)',
    year: '2026',
  },
  'formatos-tic': {
    short: 'Formatos TIC',
    status: 'En uso en el área de TIC',
    live: true,
    chips: ['React', 'Vite', 'Tailwind CSS', 'API Laravel'],
    img: { light: '/projects/formatos-tic-light.webp', dark: '/projects/formatos-tic-dark.webp', alt: 'Pantalla Nueva Acta del sistema de formatos y actas de equipo' },
    amb: { light: '#4a7f2c' },
    flow: [
      ['Acta', 'entrega o devolución'],
      ['Firma', 'firma digital en pantalla'],
      ['PDF', 'historial y exportación'],
    ],
    shortRole: 'Control de activos y actas digitales de entrega',
    swatch: 'light-dark(#2f6b3a, #5ab86b)',
    year: '2026',
  },
  openmeld: {
    short: 'OpenMeld',
    status: 'Proyecto en equipo · Deskathon 2026',
    live: true,
    chips: ['Next.js', 'TypeScript', 'AI Agents', 'Render'],
    img: { light: '/projects/openmeld.webp', alt: 'Plataforma OpenMeld para ensamble de software open source' },
    amb: { light: '#525252' },
    flow: [
      ['Idea', 'especificación en lenguaje natural'],
      ['Agentes', 'reutilización de código abierto'],
      ['App', 'entrega de prototipo funcional'],
    ],
    shortRole: 'Agentes para reutilizar open source de GitHub',
    swatch: 'light-dark(#18181b, #e4e4e7)',
    year: '2026',
  },
  'agroalerta-ai': {
    short: 'AgroAlerta AI',
    status: 'Build and Pitch · Evolución de producto',
    live: false,
    chips: ['Next.js', 'Android APK', '100 % offline', 'ConvNeXt (ONNX)'],
    img: { light: '/projects/agroalerta-landing-v2.webp', alt: 'Landing publicada de AgroAlerta AI' },
    amb: { light: '#2f6b3a' },
    flow: [
      ['Escaneo', 'hoja de café en dispositivo'],
      ['ConvNeXt', 'modelo local sin señal'],
      ['Diagnóstico', 'resultado en el teléfono'],
    ],
    shortRole: 'Detección preventiva de roya de café para productores',
    swatch: 'light-dark(#6f4528, #c79367)',
    year: '2026',
  },
  rastro: {
    short: 'Rastro',
    status: 'Hackathon NextCraft · 2026',
    live: false,
    chips: ['Ideación', 'Diseño', 'Investigación'],
    img: { light: '/projects/rastro.webp', alt: 'Rastro: mapa de exploración urbana con retos de foto' },
    amb: { light: '#d99a62' },
    tone: 'dim',
    flow: [
      ['Reto', 'foto, audio o video'],
      ['Mapa', 'recorrido a pie'],
      ['Galería', 'lo que capturas'],
    ],
    shortRole: 'Mapa interactivo de exploración urbana a pie',
    swatch: 'light-dark(#2b5b84, #70ade3)',
    year: '2026',
  },
}

export const PROJECTS: ProjectView[] = content.projects.map((p) => {
  const e = EXTRA[p.id] || {
    short: p.title,
    status: p.status,
    live: !!p.demoUrl,
    chips: p.tags,
    img: { light: p.image.src, alt: p.image.alt },
    amb: { light: '#2f6b3a' },
    flow: [['Inicio', 'proceso'], ['Desarrollo', 'implementación'], ['Entrega', 'resultado']],
    shortRole: (p as { shortRole?: string }).shortRole || p.summary,
    swatch: (p as { swatch?: string }).swatch || '#2f6b3a',
    year: (p as { year?: string }).year || '2026',
  }
  const v = (p as { video?: { show: boolean; src?: string; poster?: string; description?: string } }).video
  const hasVideo = v && v.show && v.src
  return {
    ...e,
    id: p.id,
    title: p.title,
    short: e.short,
    status: p.status,
    summary: p.summary,
    shortRole: (p as { shortRole?: string }).shortRole || e.shortRole,
    problem: (p as { problem?: string }).problem || '',
    contribution: (p as { contribution?: string }).contribution || '',
    year: (p as { year?: string }).year || e.year,
    swatch: (p as { swatch?: string }).swatch || e.swatch,
    demoUrl: p.demoUrl ?? null,
    repoUrl: p.repoUrl ?? null,
    video: hasVideo ? { src: v.src!, poster: v.poster ?? p.image.src, description: v.description } : null,
    sections: p.sections as ProjectView['sections'],
    fullTitle: p.title,
    technologies: p.technologies ?? [],
    og: `/og/proyectos/${p.id}.jpg`,
    mobileShowcase: (p as { mobileShowcase?: MobileShowcase }).mobileShowcase ?? null,
    landingUrl: (p as { landingUrl?: string }).landingUrl ?? null,
    apkUrl: (p as { apkUrl?: string }).apkUrl ?? null,
    caseStudy: (p as { caseStudy?: CaseStudy }).caseStudy ?? null,
  }
})

export const site = content.site
export { content }

/** Certificaciones (se editan en content/content.json; url es opcional) */
export type Certification = { title: string; issuer: string; status: string; url?: string }
export const CERTIFICATIONS: Certification[] = ((content as { certifications?: Certification[] }).certifications ?? [])
