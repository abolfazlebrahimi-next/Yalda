'use client'
// components/ui.jsx — shared UI pieces: header, countdown ring, confetti, live board
import { useEffect, useMemo, useRef, useState } from 'react'
import { faDigits } from '@/lib/fa'
import { YaldaLogo, Star8 } from './art'
import { getIdentity, saveNickname } from '@/lib/identity'

export function TopBar({ wide = false }) {
  return (
    <div className="topbar">
      <a href="/" className="row" style={{ gap: 10 }}>
        <YaldaLogo size={40} />
        <div className="col" style={{ gap: 0 }}>
          <b style={{ fontSize: 15.5, fontWeight: 900, color: 'var(--gold-soft)' }}>شاهنامه‌باز</b>
          <span className="small muted" style={{ fontSize: 10.5 }}>نبرد قهرمانان</span>
        </div>
      </a>
      <div className="brand-chip">
        <span className="luko">لوکو</span>
        <span style={{ opacity: 0.75 }}>بازی. یادگیری. رشد</span>
      </div>
    </div>
  )
}

/** Server-synced countdown ring. pass phaseEndsAt + offsetRef from socket payloads. */
export function CountdownRing({ phaseEndsAt, offsetRef, totalMs = 15000, size = 58 }) {
  const [remaining, setRemaining] = useState(0)
  useEffect(() => {
    if (!phaseEndsAt) { setRemaining(0); return }
    let raf
    const tick = () => {
      const off = offsetRef?.current || 0
      const rem = Math.max(0, phaseEndsAt - (Date.now() + off))
      setRemaining(rem)
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [phaseEndsAt])
  const seconds = Math.ceil(remaining / 1000)
  const ratio = totalMs > 0 ? remaining / totalMs : 0
  const R = 24
  const CIRC = 2 * Math.PI * R
  const urgent = seconds <= 5
  return (
    <div className={`timer-wrap ${urgent ? 'urgent' : ''}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 58 58">
        <circle cx="29" cy="29" r={R} fill="rgba(43,9,17,0.6)" stroke="rgba(231,184,91,0.25)" strokeWidth="5" />
        <circle
          cx="29" cy="29" r={R}
          fill="none"
          stroke={urgent ? '#ff5a70' : 'var(--gold)'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC * (1 - Math.max(0, Math.min(1, ratio)))}
          style={{ transition: 'stroke-dashoffset 0.25s linear' }}
        />
      </svg>
      <div className="timer-num">{faDigits(seconds)}</div>
    </div>
  )
}

export function Confetti({ duration = 2600 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const w = window.innerWidth, h = window.innerHeight
    canvas.width = w * dpr; canvas.height = h * dpr
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`
    ctx.scale(dpr, dpr)
    const colors = ['#D62842', '#E7B85B', '#F5D9A0', '#37C06D', '#FFF3DE']
    const parts = Array.from({ length: 90 }, () => ({
      x: w / 2 + (Math.random() - 0.5) * w * 0.5,
      y: h * 0.28 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 9,
      vy: -5 - Math.random() * 7,
      size: 5 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    }))
    let stop = false
    const t0 = performance.now()
    function frame(t) {
      if (stop) return
      ctx.clearRect(0, 0, w, h)
      const dt = 1
      for (const p of parts) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.28; p.rot += p.vr
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size / 1.6)
        else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2); ctx.fill() }
        ctx.restore()
      }
      if (t - t0 < duration) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
    return () => { stop = true }
  }, [duration])
  return <canvas ref={ref} className="confetti-canvas" aria-hidden="true" />
}

export function NicknameGuard({ title, description, onDone, confirmLabel = 'ادامه' }) {
  const [value, setValue] = useState('')
  const [shake, setShake] = useState(false)
  const submit = () => {
    const v = value.trim()
    if (v.length < 2) { setShake(true); setTimeout(() => setShake(false), 450); return }
    saveNickname(v)
    onDone(v)
  }
  return (
    <div className="card ornate mt-16 fade-up">
      <h2 className="h-display h-gold" style={{ fontSize: 22 }}>{title}</h2>
      <p className="subtitle" style={{ fontSize: 14 }}>{description}</p>
      <div className="col mt-16">
        <input
          className={`input ${shake ? 'shake-input' : ''}`}
          placeholder="نام یا لقب قهرمانی تو..."
          maxLength={24}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          autoFocus
        />
        <button className="btn btn-gold btn-block" onClick={submit}>{confirmLabel}</button>
      </div>
    </div>
  )
}

export function OrnamentDivider({ children }) {
  return (
    <div className="divider-orn">
      <Star8 size={14} />
      {children}
      <Star8 size={14} />
    </div>
  )
}

export function BackHomeLink() {
  return (
    <a href="/" className="small muted row center" style={{ padding: '8px 0' }}>
      بازگشت به خانه
    </a>
  )
}

export function ErrorNote({ children }) {
  if (!children) return null
  return <div className="error-text">{children}</div>
}
