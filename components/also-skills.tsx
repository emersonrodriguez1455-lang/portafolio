'use client'

import { useState } from 'react'

type Group = { title: string; items: string[]; note?: string }

/** Resto de habilidades. En celular se muestran los 3 grupos principales y el resto queda plegado. */
export function AlsoSkills({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState(false)
  const hidden = groups.length - 3
  return (
    <>
      <div className="also" data-open={open}>
        {groups.map((g) => (
          <div className="grp" key={g.title}>
            <div className="lbl">{g.title}</div>
            <div className="items">{g.items.map((it) => <span key={it}>{it}</span>)}</div>
            {g.note && <div className="note">{g.note}</div>}
          </div>
        ))}
      </div>
      <button type="button" className="also-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Ver menos' : `Ver las otras ${hidden} categorías`}
        <svg viewBox="0 0 24 24" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : undefined }}><path d="M6 9l6 6 6-6" /></svg>
      </button>
    </>
  )
}
