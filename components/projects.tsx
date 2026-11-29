'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PROJECTS, type ProjectView } from '@/lib/portfolio'
import { Chip, Glyph } from '@/components/icons'
import { ProjectPanel } from '@/components/project-panel'
import { isLite } from '@/lib/lite'

const W = 860, STR = 28, TOTAL = 24, XS = 640, ZS = 210, RY = 30
const R = W / ((TOTAL * Math.PI) / 180)
const SW = W / STR
type Mode = 'light' | 'dark'

function Toggle({ p, mode, set }: { p: ProjectView; mode: Mode; set: (m: Mode) => void }) {
  if (!p.img.dark) return null
  return (
    <div className="tog" role="group" aria-label="Modo claro u oscuro">
      <button type="button" aria-pressed={mode === 'light'} aria-label="Modo día" onClick={(e) => { e.stopPropagation(); set('light') }}>{Glyph.sun}</button>
      <button type="button" aria-pressed={mode === 'dark'} aria-label="Modo noche" onClick={(e) => { e.stopPropagation(); set('dark') }}>{Glyph.moon}</button>
    </div>
  )
}

function Info({ p, onOpen }: { p: ProjectView; onOpen: () => void }) {
  return (
    <>
      <span className={`pill${p.live ? ' live' : ''}`}>{p.status}</span>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <div className="chips">{p.chips.map((c) => <Chip key={c} name={c} />)}</div>
      <div className="btns">
        <button type="button" className="b main" onClick={onOpen}>Ver proyecto {Glyph.expand}</button>
        {p.demoUrl && <a className="b" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Demo {Glyph.up}</a>}
        {p.repoUrl && <a className="b" href={p.repoUrl} target="_blank" rel="noopener noreferrer">Código {Glyph.code}</a>}
      </div>
    </>
  )
}

export function Projects() {
  const [active, setActive] = useState(0)
  const [themes, setThemes] = useState<Record<string, Mode>>({})
  const [open, setOpen] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [left, setLeft] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const flatRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number | null; moved: number }>({ x: null, moved: 0 })
  const tap = useRef<{ x: number | null; moved: number }>({ x: null, moved: 0 })
  const lock = useRef(false)
  const activeRef = useRef(active)
  const [lite, setLite] = useState(false)
  activeRef.current = active

  useEffect(() => {
    const root = document.documentElement
    const sync = () => setLite(isLite())
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])

  const modeOf = (p: ProjectView): Mode => (p.img.dark ? themes[p.id] ?? 'light' : 'light')
  const imgOf = (p: ProjectView) => (modeOf(p) === 'dark' && p.img.dark ? p.img.dark : p.img.light)
  const ambOf = (p: ProjectView) => (modeOf(p) === 'dark' && p.amb.dark ? p.amb.dark : p.amb.light)
  const setMode = (id: string) => (m: Mode) => setThemes((t) => ({ ...t, [id]: m }))
  const cur = PROJECTS[active]

  const go = useCallback((i: number, fromFlat = false) => {
    const n = Math.max(0, Math.min(PROJECTS.length - 1, i))
    setActive(n)
    const flat = flatRef.current
    if (!fromFlat && flat && getComputedStyle(flat).display !== 'none') {
      const c = flat.children[n] as HTMLElement
      flat.scrollTo({ left: c.offsetLeft - (flat.clientWidth - c.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [])

  // escala del escenario 3D
  useEffect(() => {
    const fit = () => {
      const cw = stageRef.current?.clientWidth || window.innerWidth
      const s = Math.min(1, cw / 1440) * (cw >= 1280 ? 0.86 : 1) * 1.12
      setScale(s); setLeft((cw - 1440 * s) / 2)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // arrastre, rueda horizontal y flechas del teclado
  useEffect(() => {
    const stage = stageRef.current!
    const down = (e: PointerEvent) => { if ((e.target as Element).closest('.gp,.tog')) return; drag.current = { x: e.clientX, moved: 0 } }
    const move = (e: PointerEvent) => { if (drag.current.x !== null) drag.current.moved = e.clientX - drag.current.x }
    const up = () => {
      if (drag.current.x === null) return
      const dx = drag.current.moved; drag.current.x = null
      if (Math.abs(dx) > 50) setActive((a) => Math.max(0, Math.min(PROJECTS.length - 1, a + (dx < 0 ? 1 : -1))))
    }
    const wheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (Math.abs(dx) > 25) {
        e.preventDefault()
        if (!lock.current) { setActive((a) => Math.max(0, Math.min(PROJECTS.length - 1, a + Math.sign(dx)))); lock.current = true; setTimeout(() => (lock.current = false), 650) }
      }
    }
    const key = (e: KeyboardEvent) => {
      if (document.body.classList.contains('lock')) return
      const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.height === 0) return
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target !== stage) return
        e.preventDefault()
        setOpen(PROJECTS[activeRef.current]?.id ?? null)
        return
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      setActive((a) => Math.max(0, Math.min(PROJECTS.length - 1, a + (e.key === 'ArrowRight' ? 1 : -1))))
    }
    stage.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    stage.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('keydown', key)
    return () => {
      stage.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up)
      stage.removeEventListener('wheel', wheel); window.removeEventListener('keydown', key)
    }
  }, [])

  // carrusel plano (celular): la tarjeta centrada es la activa
  useEffect(() => {
    const flat = flatRef.current!
    const onScroll = () => {
      const c = flat.children[0] as HTMLElement; if (!c) return
      const i = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(flat.scrollLeft / (c.clientWidth + 14))))
      setActive(i)
    }
    flat.addEventListener('scroll', onScroll, { passive: true })
    return () => flat.removeEventListener('scroll', onScroll)
  }, [])

  const strips = useMemo(
    () => Array.from({ length: STR }, (_, k) => {
      const phi = ((k - (STR - 1) / 2) * (SW / R) * 180) / Math.PI
      return { k, style: { width: SW + 1.2, marginLeft: -(SW + 1.2) / 2, backgroundPosition: `${-k * SW}px 0`, transform: `translateZ(${R}px) rotateY(${-phi}deg) translateZ(${-R}px)` } }
    }),
    [],
  )

  return (
    <section className="sec" id="proyectos" style={{ ['--amb' as string]: ambOf(cur) }}>
      <div className="amb" />
      <div className="wrap">
        <div className="head">
          <div><div className="eyebrow">// 01 proyectos</div><h2>Proyectos</h2></div>
          <div className="pc-head">
            <div className="counter" aria-live="polite">
              <span className="n">{String(active + 1).padStart(2, '0')}</span>
              <span className="of">/ {String(PROJECTS.length).padStart(2, '0')}</span>
              <span className="nm">{cur.title}</span>
            </div>
            <div className="arrows">
              <button type="button" className="arr" aria-label="Proyecto anterior" disabled={active === 0} onClick={() => go(active - 1)}>{Glyph.prev}</button>
              <button type="button" className="arr" aria-label="Proyecto siguiente" disabled={active === PROJECTS.length - 1} onClick={() => go(active + 1)}>{Glyph.next}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="stage3d" ref={stageRef} tabIndex={0} aria-label="Carrusel 3D de proyectos" style={{ height: 700 * scale }}>
        <div className="rig" style={{ transform: `scale(${scale})`, left }}>
          <div className="floor"><i /></div>
          <div className="floorglow" />
          <div className="persp">
            <div className="track">
              {PROJECTS.map((p, i) => {
                const d = i - active, ad = Math.abs(d)
                const maxAd = lite ? 1 : 2
                const shown = ad <= maxAd
                const img = shown ? imgOf(p) : ''
                return (
                  <div
                    key={p.id}
                    className="p3d"
                    role="button"
                    tabIndex={shown ? 0 : -1}
                    aria-label={`Ver proyecto: ${p.title}`}
                    aria-hidden={!shown}
                    onClick={() => {
                      if (Math.abs(drag.current.moved) >= 6) return
                      if (i !== active) setActive(i)
                      setOpen(p.id)
                    }}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter' && e.key !== ' ') return
                      e.preventDefault()
                      if (i !== active) setActive(i)
                      setOpen(p.id)
                    }}
                    style={{
                      transform: lite
                        ? `translate3d(${d * XS}px,0,0) scale(${ad === 0 ? 1 : 0.86})`
                        : `translate3d(${d * XS}px,0,${-ad * ZS}px) rotateY(${-d * RY}deg)`,
                      ['--tx' as string]: `${d * XS}px`,
                      ['--sc' as string]: ad === 0 ? 1 : 0.86,
                      ['--dim' as string]: d === 0 ? 1 : Math.max(0.2, 0.52 - 0.14 * (ad - 1)),
                      ...(img ? { ['--img' as string]: `url("${img}")` } : {}),
                      ...(p.tone === 'dim' ? { ['--b' as string]: 0.74, ['--sat' as string]: 0.78 } : {}),
                      opacity: shown ? 1 : 0,
                      pointerEvents: shown ? 'auto' : 'none',
                    }}
                  >
                    <span className="p3d-shot" aria-hidden="true" />
                    {!lite && shown && strips.map((s) => (
                      <span key={s.k} className={`strip${s.k === 0 ? ' first' : s.k === STR - 1 ? ' last' : ''}`} style={s.style} />
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="tog-slot"><Toggle p={cur} mode={modeOf(cur)} set={setMode(cur.id)} /></div>
          <div className="gp swap" id="gp" key={cur.id}><Info p={cur} onOpen={() => setOpen(cur.id)} /></div>
        </div>
      </div>

      <div className="flat" ref={flatRef}>
        {PROJECTS.map((p, i) => (
          <div className="fcard" key={p.id}>
            <div
              className="fshot"
              role="button"
              tabIndex={0}
              aria-label={`Ver proyecto: ${p.title}`}
              onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); tap.current = { x: e.clientX, moved: 0 } }}
              onPointerMove={(e) => { if (tap.current.x !== null) tap.current.moved = e.clientX - tap.current.x }}
              onClick={() => { if (Math.abs(tap.current.moved) < 8) setOpen(p.id) }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(p.id) } }}
              style={p.tone === 'dim' ? { ['--b' as string]: 0.74, ['--sat' as string]: 0.78 } : undefined}
            >
              <img
                className="fshot-img"
                src={imgOf(p)}
                alt=""
                width={860}
                height={538}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />
              <Toggle p={p} mode={modeOf(p)} set={setMode(p.id)} />
            </div>
            <div className="gp"><Info p={p} onOpen={() => setOpen(p.id)} /></div>
          </div>
        ))}
      </div>
      <p className="hint mono">Arrastra, usa las flechas ← → o desplázate en horizontal</p>

      <ProjectPanel project={open ? PROJECTS.find((p) => p.id === open)! : null} index={open ? PROJECTS.findIndex((p) => p.id === open) : 0} onClose={() => setOpen(null)} />
    </section>
  )
}
