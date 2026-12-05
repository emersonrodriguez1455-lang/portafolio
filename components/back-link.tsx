import Link from 'next/link'

export function BackLink({ href, label = 'Volver' }: { href: string; label?: string }) {
  return <Link className="enlace back" href={href}>{label}</Link>
}
