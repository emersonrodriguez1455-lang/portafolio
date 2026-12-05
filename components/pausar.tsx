'use client'

import { useEffect, useState } from 'react'

/** Guarda la pausa en localStorage y pone o quita `html.calma`. */
export function Pausar() {
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    const sync = () => {
      try { setPausado(localStorage.getItem('movimiento') === 'pausado') } catch { setPausado(false) }
    }
    sync()
    window.addEventListener('movimiento', sync)
    return () => window.removeEventListener('movimiento', sync)
  }, [])

  function toggle() {
    let on = false
    try { on = localStorage.getItem('movimiento') === 'pausado' } catch { on = false }
    if (on) {
      try { localStorage.removeItem('movimiento') } catch { /* almacenamiento no disponible */ }
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.classList.remove('calma')
      }
    } else {
      try { localStorage.setItem('movimiento', 'pausado') } catch { /* sigue en esta visita */ }
      document.documentElement.classList.add('calma')
    }
    window.dispatchEvent(new Event('movimiento'))
  }

  return (
    <button type="button" className="btn-texto" data-pausar aria-pressed={pausado} onClick={toggle}>
      {pausado ? 'Reanudar movimiento' : 'Pausar movimiento'}
    </button>
  )
}
