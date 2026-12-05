/** Monograma ES. El cuadrado bermellón es el único acento de la marca. */
export function Monograma({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M13 17h14M13 17v30h14M13 32h11" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" />
      <path d="M51 17H41.5a7.5 7.5 0 0 0 0 15h2a7.5 7.5 0 0 1 0 15H34" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
      <rect x="53" y="53" width="5" height="5" fill="var(--acento)" />
    </svg>
  )
}
