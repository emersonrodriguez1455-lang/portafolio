'use client'

import { useState } from 'react'

export function Copiar({ email, copiar, copiado }: { email: string; copiar: string; copiado: string }) {
  const [ok, setOk] = useState(false)

  async function onClick() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = email
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.left = '-999px'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setOk(true)
    window.setTimeout(() => setOk(false), 2000)
  }

  return (
    <button type="button" className="btn btn-sec" onClick={onClick} aria-live="polite">
      {ok ? copiado : copiar}
    </button>
  )
}
