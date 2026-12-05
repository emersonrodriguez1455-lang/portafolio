/**
 * Artículos del blog. Contenido en TypeScript (sin dependencias extra).
 * draft: true → no se lista, no entra al sitemap ni al RSS y su página no se genera.
 */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'code'; lang: string; code: string }

export type Post = {
  slug: string
  title: string
  description: string
  date: string // AAAA-MM-DD
  tags: string[]
  draft?: boolean
  body: Block[]
}

const POSTS_ALL: Post[] = [
  {
    slug: 'quien-soy-y-por-que-me-gusta-el-backend',
    title: 'Quién soy y por qué me gusta el backend',
    description:
      'Soy Emerson Sontay, desarrollador de Chimaltenango, Guatemala. Cuento de dónde vengo, qué estoy estudiando y por qué elegí enfocarme en el backend.',
    date: '2026-11-30',
    tags: ['Sobre mí', 'Backend', 'Carrera'],
    body: [
      { t: 'p', text: 'Me llamo Emerson Gerardo Sontay Rodríguez, tengo 18 años y soy de Chimaltenango, Guatemala. Soy desarrollador y quiero enfocarme en el backend: la parte de un sistema que no se ve, pero que guarda los datos, aplica las reglas y responde cada vez que alguien hace clic.' },
      { t: 'h2', text: 'De dónde vengo' },
      { t: 'p', text: 'Estudié el Bachillerato Industrial y Perito en Computación en el Liceo Cristiano Hispanoamericano, en Chimaltenango, y soy de la promoción 2026. En 2027 empiezo Ingeniería en Sistemas en la Universidad Mariano Gálvez de Guatemala.' },
      { t: 'p', text: 'Mientras tanto sigo aprendiendo por mi cuenta: estoy cursando el Certificado Profesional de Soporte de TI de Microsoft en Coursera y cursos de Cisco Networking Academy. Me gusta entender cómo funciona todo, desde una red hasta una base de datos.' },
      { t: 'h2', text: 'Mi primera experiencia real' },
      { t: 'p', text: 'De agosto a septiembre de 2026 hice mi práctica profesional en el área de TIC de Agroindustria Legumex. Ahí colaboré en el frontend de dos sistemas internos, en pareja con una compañera de backend y con apoyo de los ingenieros del área, y también hice tareas de soporte TI. Las interfaces se hicieron con ayuda de inteligencia artificial: yo definí el diseño, revisé el código y probé cada comportamiento. En octubre de 2026 hice además un trabajo freelance para Ferretería y Herramientas JEED.' },
      { t: 'h2', text: 'Por qué el backend' },
      { t: 'p', text: 'Trabajar en el frontend me enseñó mucho, pero lo que más me llamaba la atención era lo que pasaba del otro lado: de dónde venían los datos, por qué una petición fallaba y cómo se decidía quién podía ver qué. Me di cuenta de que disfruto más resolver ese tipo de problemas.' },
      { t: 'ul', items: [
        'Me gusta la lógica: pensar en reglas, casos límite y errores antes de que ocurran.',
        'Me gusta que el resultado se pueda medir: una consulta responde bien o no, un endpoint devuelve lo correcto o no.',
        'Me gusta pensar en sistemas completos, no solo en pantallas.',
      ] },
      { t: 'h2', text: 'Qué estoy aprendiendo ahora' },
      { t: 'p', text: 'Estoy profundizando en Node.js, Express, SQL y APIs REST, y practicando con bases de datos como PostgreSQL, MySQL y SQLite: crear tablas y llaves foráneas, relaciones, consultas con INNER JOIN e índices. Todavía estoy en un nivel inicial y lo digo con honestidad; lo importante para mí es avanzar todos los días.' },
      { t: 'p', text: 'Uso la IA como herramienta de apoyo para aprender: le pido que me explique, me corrija y me enseñe buenas prácticas, pero reviso y pruebo todo lo que entrego.' },
      { t: 'p', text: 'Si buscan a alguien con ganas de aprender backend, pueden ver mis proyectos en este portafolio o escribirme a emersonrodriguez1455@gmail.com.' },
    ],
  },
  {
    slug: 'como-pienso-una-api-rest-con-node-y-express',
    title: 'Cómo pienso una API REST con Node y Express',
    description:
      'Los pasos que sigo para diseñar una API REST sencilla con Node.js y Express: recursos, rutas, códigos de estado, validación y orden del código. Con un ejemplo de datos ficticios.',
    date: '2026-11-30',
    tags: ['Backend', 'Node.js', 'Express', 'API REST'],
    body: [
      { t: 'p', text: 'Estoy aprendiendo backend y una de las cosas que más practico es diseñar APIs REST. Aquí cuento cómo las pienso hoy, paso a paso. No es una guía definitiva: es lo que he ido entendiendo como desarrollador, y seguro lo voy a mejorar con el tiempo.' },
      { t: 'h2', text: '1. Primero los recursos, después el código' },
      { t: 'p', text: 'Antes de abrir el editor me pregunto: ¿qué "cosas" maneja el sistema? En una mesa de ayuda, por ejemplo, serían usuarios, tickets y comentarios. Cada una se vuelve un recurso con su propia ruta, siempre en plural y con sustantivos, no con verbos.' },
      { t: 'ul', items: [
        'GET /api/tickets → lista de tickets',
        'GET /api/tickets/:id → un ticket',
        'POST /api/tickets → crear un ticket',
        'PATCH /api/tickets/:id → cambiar parte de un ticket (por ejemplo, su estado)',
        'DELETE /api/tickets/:id → eliminarlo',
      ] },
      { t: 'h2', text: '2. Responder con el código de estado correcto' },
      { t: 'p', text: 'El código de estado le dice al cliente qué pasó sin que tenga que leer el mensaje. Los que más uso son: 200 (todo bien), 201 (se creó algo), 400 (los datos que enviaste están mal), 404 (no existe), 401/403 (no tienes sesión o permiso) y 500 (falló el servidor).' },
      { t: 'h2', text: '3. Nunca confiar en lo que llega' },
      { t: 'p', text: 'Todo lo que viene del cliente se valida: que los campos obligatorios existan, que tengan el tipo correcto y que los valores tengan sentido. Si algo falla, respondo 400 con un mensaje claro en lugar de dejar que el error llegue a la base de datos.' },
      { t: 'h2', text: '4. Un ejemplo pequeño' },
      { t: 'p', text: 'Este ejemplo usa datos ficticios en memoria para que se entienda la idea. En un proyecto real los datos irían en una base de datos como PostgreSQL.' },
      { t: 'code', lang: 'js', code: `import express from 'express'

const app = express()
app.use(express.json())

// Datos ficticios, solo para el ejemplo
let tickets = [
  { id: 1, titulo: 'No enciende el monitor', prioridad: 'alta', estado: 'abierto' },
]

app.get('/api/tickets', (req, res) => {
  res.json(tickets)
})

app.get('/api/tickets/:id', (req, res) => {
  const ticket = tickets.find((t) => t.id === Number(req.params.id))
  if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' })
  res.json(ticket)
})

app.post('/api/tickets', (req, res) => {
  const { titulo, prioridad } = req.body
  if (!titulo || !['baja', 'media', 'alta'].includes(prioridad)) {
    return res.status(400).json({ error: 'Faltan datos o la prioridad no es válida' })
  }
  const nuevo = { id: tickets.length + 1, titulo, prioridad, estado: 'abierto' }
  tickets.push(nuevo)
  res.status(201).json(nuevo)
})

app.listen(3000, () => console.log('API en http://localhost:3000'))` },
      { t: 'h2', text: '5. Ordenar el código desde el inicio' },
      { t: 'p', text: 'Cuando la API crece, tener todo en un solo archivo se vuelve difícil de mantener. La forma que estoy practicando es separar por capas:' },
      { t: 'ul', items: [
        'routes: qué URL llama a qué función.',
        'controllers: reciben la petición, validan y responden.',
        'services o models: la lógica y el acceso a la base de datos.',
        'middlewares: cosas que se repiten, como revisar la sesión o manejar errores.',
      ] },
      { t: 'h2', text: '6. Probar cada endpoint' },
      { t: 'p', text: 'Pruebo cada ruta con Postman: el caso correcto, datos incompletos, un id que no existe. Si un endpoint solo funciona en el caso feliz, todavía no está terminado.' },
      { t: 'p', text: 'Esto es lo que estoy aplicando mientras estudio Node.js, Express y SQL. Si tienen consejos o ven algo que se puede mejorar, me encantaría leerlos.' },
    ],
  },
  {
    slug: 'lo-que-aprendi-en-nextcraft-2026-y-build-and-pitch',
    title: 'Lo que aprendí en NextCraft 2026 y Build and Pitch',
    description:
      'Dos hackathons en 2026: NextCraft, con el proyecto Rastro, y Build and Pitch, con AgroAlerta AI. Qué hice en cada uno y qué me llevé.',
    date: '2026-11-30',
    tags: ['Hackathons', 'Trabajo en equipo', 'Aprendizaje'],
    body: [
      { t: 'p', text: 'En 2026 participé en dos hackathons: NextCraft y Build and Pitch. En ninguno de los dos fui el que más código escribió, y lo cuento tal cual, porque lo que más aprendí no fue técnico: fue a trabajar en equipo bajo presión y a convertir una idea en algo que se pueda explicar en pocos minutos.' },
      { t: 'h2', text: 'NextCraft: Rastro' },
      { t: 'p', text: 'NextCraft fue un hackathon internacional. Formamos un equipo de cuatro, con compañeros de estudio y compañeros nuevos, en el track "Out of the box". De ahí salió Rastro, un mapa para recorrer la ciudad a pie con retos de foto, audios y recompensas dejados en lugares reales.' },
      { t: 'p', text: 'Mi aporte fue la investigación, ideas como el formato de los retos y el diseño junto al compañero que hizo el frontend. No aporté código. Antes de Rastro investigué otra idea para creadores de contenido, pero la descartamos porque las redes sociales no permitían automatizarla sin costo. Durante el evento también conocí a otros programadores guatemaltecos.' },
      { t: 'h2', text: 'Build and Pitch: AgroAlerta AI' },
      { t: 'p', text: 'Build and Pitch se hizo en la Universidad del Valle de Guatemala: 12 horas para construir un MVP en equipo y presentarlo en un pitch de 3 minutos. Nuestro track era "Deep Tech: del paper al producto", es decir, tomar un avance científico y convertirlo en una herramienta útil.' },
      { t: 'p', text: 'Mi rol fue en la idea: propuse usar un modelo de IA ya publicado y especializado en enfermedades de la hoja de café, y llevarlo a una herramienta para los productores de Guatemala. Después pulí la idea con el equipo, pensando en que fuera fácil de usar para los agricultores. El resultado, AgroAlerta AI, es un MVP experimental, y el código se hizo con ayuda de IA.' },
      { t: 'h2', text: 'Lo que me llevé' },
      { t: 'ul', items: [
        'Una buena idea necesita un problema real detrás. Las ideas que mejor funcionaron fueron las que respondían a algo concreto.',
        'Descartar rápido también es avanzar. Investigar una idea y darse cuenta de que no es viable ahorra horas.',
        'El tiempo obliga a priorizar: es mejor un flujo pequeño que funcione que muchas funciones a medias.',
        'Explicar es parte del trabajo. Un pitch de 3 minutos obliga a entender de verdad qué problema resuelves.',
        'No hace falta escribir código para aportar: la investigación, el diseño y la comunicación también hacen avanzar a un equipo.',
      ] },
      { t: 'p', text: 'Mi meta para los próximos hackathons es aportar también en el backend, que es lo que estoy estudiando. Pueden ver los dos proyectos en la sección de proyectos de este portafolio.' },
    ],
  },
  {
    slug: 'mi-practica-de-soporte-ti-en-legumex',
    title: 'Mi práctica de soporte TI en Legumex: lo que aprendí',
    description:
      'Lo que aprendí en mi práctica profesional en el área de TIC de Agroindustria Legumex (agosto–septiembre de 2026): soporte, inventario de equipos, trato con usuarios y desarrollo de sistemas internos.',
    date: '2026-11-30',
    tags: ['Soporte TI', 'Práctica profesional', 'Experiencia'],
    body: [
      { t: 'p', text: 'De agosto a septiembre de 2026 hice mi práctica profesional supervisada en el área de TIC de Agroindustria Legumex, en El Tejar, Chimaltenango. Fueron cinco semanas que me enseñaron cómo funciona el soporte de TI en una empresa real. Aquí cuento lo que aprendí, sin datos internos de la empresa.' },
      { t: 'h2', text: 'Soporte y trato con usuarios' },
      { t: 'p', text: 'Una parte importante de la práctica fue el soporte: ayudar a las personas con sus equipos, resolver problemas y hacer limpieza preventiva. Aprendí que el soporte no es solo técnico: hay que escuchar bien, explicar sin palabras complicadas y dar seguimiento hasta que el problema quede resuelto.' },
      { t: 'h2', text: 'Inventario de equipos' },
      { t: 'p', text: 'Participé en el inventario de equipos de oficinas. Para no copiar datos a mano, usamos un script de PowerShell que recopila la información de cada computadora, como el número de serie y el nombre del equipo. Ahí entendí el valor de automatizar tareas repetitivas: menos errores y más tiempo para lo importante.' },
      { t: 'p', text: 'También registré actas de entrega de equipo con usuarios de 13 áreas. Eso me enseñó a ser ordenado y a documentar: si algo no queda registrado, después es muy difícil saber quién tiene qué.' },
      { t: 'h2', text: 'De los formatos de papel a un sistema' },
      { t: 'p', text: 'Además del soporte, colaboré en el frontend de dos sistemas internos: uno para las actas de entrega y devolución de equipo, y otro para tickets de soporte. Trabajé en pareja con una compañera de backend y con apoyo de los ingenieros del área. Las interfaces se desarrollaron con ayuda de IA; yo me encargué del diseño, de revisar el código y de probar cada comportamiento. Haber hecho soporte antes me ayudó a entender qué necesitaban de verdad las personas que iban a usar esos sistemas.' },
      { t: 'h2', text: 'Lo que me llevo' },
      { t: 'ul', items: [
        'Escuchar al usuario antes de proponer una solución.',
        'Documentar todo: actas, inventario y cambios.',
        'Automatizar lo repetitivo cuando se pueda.',
        'Probar en uso real: los errores más importantes aparecen cuando la gente usa el sistema.',
        'Pedir ayuda a tiempo y aprender de quienes tienen más experiencia.',
      ] },
      { t: 'p', text: 'Esta práctica confirmó que me gusta entender los problemas de principio a fin, y me dio más ganas de seguir aprendiendo backend y soporte de TI. Por eso ahora estudio el Certificado Profesional de Soporte de TI de Microsoft en Coursera y cursos de Cisco Networking Academy.' },
    ],
  },
]

export const POSTS: Post[] = POSTS_ALL.filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date))
export const postPath = (slug: string) => `/blog/${slug}`
export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug)

/** Minutos de lectura aproximados (200 palabras por minuto). */
export function readingMinutes(p: Post) {
  const words = p.body
    .map((b) => (b.t === 'ul' ? b.items.join(' ') : b.t === 'code' ? b.code : b.text))
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(d: string) {
  return new Date(d + 'T12:00:00Z').toLocaleDateString('es-GT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC']

/** Fecha corta de pliego: 30 NOV 2026. */
export function formatDateCorta(d: string) {
  const dt = new Date(d + 'T12:00:00Z')
  return `${dt.getUTCDate()} ${MESES[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`
}
