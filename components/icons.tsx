import { TECH_ICONS } from '@/lib/portfolio'

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const Glyph = {
  api: <svg viewBox="0 0 24 24" {...P}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" /></svg>,
  check: <svg viewBox="0 0 24 24" {...P}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  users: <svg viewBox="0 0 24 24" {...P}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" /><circle cx="17" cy="9" r="2.4" /><path d="M17.5 14.6c2.2.2 3.5 1.9 3.5 4.4" /></svg>,
  idea: <svg viewBox="0 0 24 24" {...P}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" /></svg>,
  pin: <svg viewBox="0 0 24 24" {...P}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  sun: <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>,
  moon: <svg viewBox="0 0 24 24" {...P}><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" /></svg>,
  up: <svg viewBox="0 0 24 24" {...P}><path d="M7 17L17 7M8 7h9v9" /></svg>,
  code: <svg viewBox="0 0 24 24" {...P}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>,
  expand: <svg viewBox="0 0 24 24" {...P}><path d="M14 4h6v6M20 4l-8 8M10 20H4v-6M4 20l8-8" /></svg>,
  x: <svg viewBox="0 0 24 24" {...P}><path d="M5 5l14 14M19 5L5 19" /></svg>,
  prev: <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>,
  next: <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>,
  download: <svg viewBox="0 0 24 24" {...P} strokeWidth={2.2}><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" /></svg>,
  mail: <svg viewBox="0 0 24 24" {...P} strokeWidth={2.2}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  headset: <svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="2.5" y="13" width="4" height="6" rx="1.5" /><rect x="17.5" y="13" width="4" height="6" rx="1.5" /><path d="M19.5 19c0 1.5-1.5 2.5-4 2.5H13" /></svg>,
}

/** Chip de tecnología: logo local o ícono genérico. "@users:Equipo de 4" usa un glifo. */
export function Chip({ name }: { name: string }) {
  let label = name
  let icon: React.ReactNode = null
  if (name.startsWith('@')) {
    const [g, l] = name.slice(1).split(':')
    label = l
    icon = Glyph[g as keyof typeof Glyph]
  } else {
    const t = TECH_ICONS[name]
    if (t) icon = t[0].startsWith('@') ? Glyph[t[0].slice(1) as keyof typeof Glyph] : <img className="ico" src={`/icons/${t[0]}.svg`} alt="" width={15} height={15} />
  }
  return <span className="chip">{icon}{label}</span>
}
