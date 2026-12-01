/** Marca de Emerson.dev (sin estado: sirve en servidor y cliente). */
/** Marca inventada: monograma "E" de líneas tipo código en una baldosa de vidrio, con cursor ámbar. */
export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path className="mk-e" d="M20 9h-8v14h8M12 16h6" />
        <rect className="mk-cur" x="22.6" y="20.2" width="3.2" height="2.8" rx=".7" />
      </svg>
    </span>
  )
}
export function Brand() {
  return <><Mark /><span className="bt">Emerson<i>.</i><b>dev</b></span></>
}
