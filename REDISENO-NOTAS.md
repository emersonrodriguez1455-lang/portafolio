# Notas del rediseño (rama `rediseno-mockup`)

Decisiones simples donde el plan no cerraba un detalle, y lo que no se pudo cumplir al pie de la letra.

## Paleta

Se queda la de la ronda 1, la del commit `e586396`: grafito `#121211`, crema `#EDE8DE` y bermellón `#FF5B2E`. Los tokens extra de la ronda 2 (`--grafito-3`, `--papel-2`, `--tiza-80`, `--acento-texto`) apuntan a esos mismos colores. El bloque del hero y el contacto usan `var(--acento)`. No hay hex en los componentes; `theme-color` repite `#121211` porque la etiqueta meta no lee variables CSS. El favicon es un archivo estático con los mismos tres colores.

## Lighthouse móvil (`pnpm start`, simulación 4G)

Medido el 5 dic 2026 con Lighthouse 12.8.2 sobre `http://localhost:3456`.

| Categoría | Resultado | Objetivo |
|---|---|---|
| Rendimiento | 96 | ≥ 95 |
| Accesibilidad | 100 | ≥ 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Métricas de laboratorio: FCP 0,9 s, LCP 2,7 s, CLS 0, TBT 40 ms, Speed Index 0,9 s, TTI 3,2 s.

El LCP de laboratorio es el párrafo del hero (2,7 s). El brief pide LCP < 2,0 s. La categoría de rendimiento sí pasa. En el celular ese párrafo es más grande que la parte visible de la foto, así que la foto no es el LCP.

## Desviaciones

1. **Foto.** El hero usa `emerson-hero-900.webp` y `emerson-hero-600.webp`, solo escaladas, sobre un bloque `var(--acento)`. El sello queda en la esquina inferior del bloque, no sobre la cara. Se omitió la nota «de ahí viene mi gusto por los planos»: no es un hecho.
2. **`fetchpriority` de la foto.** El plan lo pide en la imagen. En móvil eso precargaba la foto por delante de Instrument Sans y el párrafo (el LCP real) pasaba de 2,7 s a 3,5 s, y Rendimiento bajaba a 91. La precarga con prioridad alta quedó solo para escritorio (`media="(min-width: 1100px)"`). En el celular la foto se pide con la prioridad normal del navegador.
3. **JavaScript de la portada.** Unos 187 KB gzip. React 19 y el runtime de Next 16 ocupan casi todo; el código propio (movimiento, pausa, índice, copiar) es una fracción. No baja de 100 KB sin quitar el framework.
4. **Modo liviano.** El plan dice añadir `calma` también con pocos núcleos, poca memoria o ahorro de datos, y a la vez dejar E1 en versión corta. `calma` apaga todo el CSS de movimiento. Por eso el modo liviano usa la clase `liviano` (apaga E2, E4 y E6; E1 solo opacidad, 300 ms; E3 se ve sin animar). `calma` queda para `prefers-reduced-motion` y para «Pausar movimiento».
5. **Cajetín.** Solo los textos del copy: 4 celdas en la portada y 5 en cada proyecto. No se inventó una sexta celda «ESCALA» en los proyectos.
6. **Aire entre proyectos.** El padding grande del pliego va en la portada, en el bloque de proyectos y en los pliegos 05–09. Las hojas 01–04 se separan 64 px dentro de ese bloque, para no repetir 176 px de padding en cada una.
7. **Esquema de la API.** Tres rectángulos unidos, con las palabras «Cliente», «Servidor» y «Base de datos». Sin rutas, sin endpoints y sin JSON.
8. **Rastro.** La segunda etiqueta dice «Qué hicimos», como está escrito en el copy.
9. **Soporte técnico.** Debajo de la fila Backend, en segundo plano: «También: soporte técnico — Windows, redes básicas, hardware, Microsoft 365». Lo pidió el dueño del diseño; no está en la tabla de cuatro filas del copy.
10. **Analítica.** GA y Clarity siguen en el layout, con `strategy="lazyOnload"`. Clarity además espera una interacción antes de descargar el tag, para el PC de bajos recursos. Analytics y Speed Insights de Vercel solo se incluyen cuando existe `process.env.VERCEL` (en la preview y en producción). En `pnpm start` local esos scripts responden 404 y rompían Buenas prácticas.
11. **Fuentes.** Cinco woff2, 114 KB en total. Cabinet Grotesk 500 y 800 en `public/fonts/`. Instrument Sans (variable, solo latin), Instrument Serif (solo itálica 400) y JetBrains Mono 400 se cargan con `next/font/local` desde los paquetes, para no arrastrar latin-ext. Precarga: Cabinet 800 e Instrument Sans.
12. **Íconos y grano.** PNG de 32, 180 y 512 generados con sharp desde `app/icon.svg`. El grano es un PNG de 128×128, blanco, con alfa 14 en cerca del 25 % de los píxeles.
13. **Retrato pequeño.** `me-chip-160.webp` a 64 px, circular, junto a «— Emerson». El `alt` va vacío porque el nombre ya está al lado. La foto grande sí lleva el alt del copy.
14. **Capturas de día y noche** (`tickets-light.webp`, `tickets-dark.webp`, cerca de 77 KB) superan 60 KB. Solo se usan en la página del proyecto, no en la portada. La portada usa `tickets-tic.webp` (36 KB) y la versión de 720.
15. **Índice móvil.** Los diez pliegos se muestran como números `00`–`09`, más los enlaces de la navegación, CV y pausar. No se inventaron títulos extra.

## Comprobado aparte de Lighthouse

- Sin JavaScript la portada muestra el texto (no se agrega la clase `js` y nada arranca en opacidad 0).
- Con `prefers-reduced-motion: reduce` y con «Pausar movimiento» / «Reanudar movimiento» el contenido queda visible y `html` recibe `calma`. La pausa se guarda en `localStorage` bajo la clave `movimiento`.
- El índice móvil se cierra con Esc y devuelve el foco al botón.
- Rutas vivas: `/`, `/blog`, `/blog/[slug]`, `/blog/rss.xml`, `/proyectos/[slug]`, 404, sitemap y robots.
- No quedan en el código `server.js`, `whoami`, `backdrop-filter`, «Asistido con IA» ni la palabra «junior».
