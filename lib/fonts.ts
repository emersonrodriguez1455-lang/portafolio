import localFont from 'next/font/local'

/** Titulares. Solo el peso 800 se precarga. */
export const cabinet800 = localFont({
  src: '../public/fonts/cabinet-grotesk-800.woff2',
  weight: '800',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-display',
  adjustFontFallback: 'Arial',
  fallback: ['Arial', 'sans-serif'],
})

export const cabinet500 = localFont({
  src: '../public/fonts/cabinet-grotesk-500.woff2',
  weight: '500',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-display-500',
  adjustFontFallback: 'Arial',
  fallback: ['Arial', 'sans-serif'],
})

/** Texto. Un solo archivo variable, latin, precargado. */
export const instrumentSans = localFont({
  src: '../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-sans',
  adjustFontFallback: 'Arial',
  fallback: ['Arial', 'sans-serif'],
})

/** Acento humano: solo la itálica 400. */
export const instrumentSerif = localFont({
  src: '../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
  weight: '400',
  style: 'italic',
  display: 'swap',
  preload: false,
  variable: '--font-serif',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Times New Roman', 'serif'],
})

export const jetbrains = localFont({
  src: '../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-mono',
  adjustFontFallback: 'Arial',
  fallback: ['ui-monospace', 'monospace'],
})

export const fontVars = [
  cabinet800.variable,
  cabinet500.variable,
  instrumentSans.variable,
  instrumentSerif.variable,
  jetbrains.variable,
].join(' ')
