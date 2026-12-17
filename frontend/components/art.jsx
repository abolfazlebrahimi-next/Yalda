'use client'
// components/art.jsx — hand-crafted SVG art: pomegranates, watermelon, lanterns, ornaments
// (inline SVG keeps the payload tiny for Iranian mobile networks)
import { usePathname } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'

const GOLD = '#E7B85B'
const GOLD_SOFT = '#F5D9A0'
const GOLD_DEEP = '#C9963F'
const RED = '#D62842'
const RED_DEEP = '#741629'
const GREEN = '#287A48'
const CREAM = '#FFF3DE'

export function YaldaLogo({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <radialGradient id="pome-body" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#F0506A" />
          <stop offset="55%" stopColor={RED} />
          <stop offset="100%" stopColor={RED_DEEP} />
        </radialGradient>
        <linearGradient id="pome-crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_SOFT} />
          <stop offset="100%" stopColor={GOLD_DEEP} />
        </linearGradient>
      </defs>
      {/* crossed swords behind */}
      <g opacity="0.85" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round">
        <line x1="22" y1="112" x2="98" y2="46" />
        <line x1="98" y1="112" x2="22" y2="46" />
      </g>
      <g stroke={GOLD_DEEP} strokeWidth="2">
        <line x1="16" y1="118" x2="30" y2="104" strokeWidth="6" />
        <line x1="104" y1="118" x2="90" y2="104" strokeWidth="6" />
      </g>
      {/* leaf */}
      <path d="M33 44 Q 20 26 6 31 Q 15 48 33 44 Z" fill={GREEN} stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* crown */}
      <path d="M45 43 L 50 25 L 56 37 L 60 20 L 64 37 L 70 25 L 75 43 Z" fill="url(#pome-crown)" stroke={GOLD_DEEP} strokeWidth="1.5" />
      {/* body */}
      <ellipse cx="60" cy="80" rx="45" ry="42" fill="url(#pome-body)" stroke={GOLD} strokeWidth="2.5" />
      <ellipse cx="46" cy="66" rx="13" ry="9" fill="rgba(255,255,255,0.22)" />
      {/* seeds */}
      <g fill="#E4495C" stroke="rgba(255,243,222,0.7)" strokeWidth="1">
        <circle cx="60" cy="72" r="6" />
        <circle cx="48" cy="80" r="6" />
        <circle cx="72" cy="80" r="6" />
        <circle cx="54" cy="92" r="6" />
        <circle cx="66" cy="92" r="6" />
        <circle cx="60" cy="103" r="5.4" />
        <circle cx="40" cy="92" r="5" />
        <circle cx="80" cy="92" r="5" />
      </g>
    </svg>
  )
}

export function PomegranateBig({ size = 150, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 1.08} viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <radialGradient id="pome2" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#F0506A" />
          <stop offset="55%" stopColor={RED} />
          <stop offset="100%" stopColor={RED_DEEP} />
        </radialGradient>
        <linearGradient id="pome2c" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_SOFT} />
          <stop offset="100%" stopColor={GOLD_DEEP} />
        </linearGradient>
      </defs>
      <path d="M35 46 Q 22 28 6 33 Q 16 50 35 46 Z" fill={GREEN} stroke={GOLD_DEEP} strokeWidth="1.5" />
      <path d="M45 44 L 50 26 L 56 38 L 60 21 L 64 38 L 70 26 L 75 44 Z" fill="url(#pome2c)" stroke={GOLD_DEEP} strokeWidth="1.5" />
      <ellipse cx="60" cy="80" rx="45" ry="42" fill="url(#pome2)" stroke={GOLD} strokeWidth="2.5" />
      <ellipse cx="47" cy="65" rx="14" ry="10" fill="rgba(255,255,255,0.2)" />
      <g fill="#E4495C" stroke="rgba(255,243,222,0.7)" strokeWidth="1">
        <circle cx="60" cy="72" r="6" /><circle cx="48" cy="80" r="6" /><circle cx="72" cy="80" r="6" />
        <circle cx="54" cy="92" r="6" /><circle cx="66" cy="92" r="6" /><circle cx="60" cy="103" r="5.4" />
        <circle cx="40" cy="92" r="5" /><circle cx="80" cy="92" r="5" />
      </g>
    </svg>
  )
}

export function WatermelonSlice({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 4 A 56 56 0 0 1 116 60 L 60 60 Z" fill={GREEN} transform="rotate(45 60 60)" />
      <path d="M60 12 A 48 48 0 0 1 108 60 L 60 60 Z" fill={CREAM} transform="rotate(45 60 60)" />
      <path d="M60 16 A 44 44 0 0 1 104 60 L 60 60 Z" fill={RED} transform="rotate(45 60 60)" />
      <g fill="#2A0B12">
        <ellipse cx="58" cy="34" rx="2.6" ry="4.4" transform="rotate(25 58 34)" />
        <ellipse cx="42" cy="48" rx="2.6" ry="4.4" transform="rotate(-18 42 48)" />
        <ellipse cx="72" cy="50" rx="2.6" ry="4.4" transform="rotate(40 72 50)" />
        <ellipse cx="56" cy="46" rx="2.6" ry="4.4" transform="rotate(10 56 46)" />
      </g>
    </svg>
  )
}

export function Lantern({ size = 44, glow = true }) {
  return (
    <svg width={size} height={size * 1.7} viewBox="0 0 40 70" aria-hidden="true">
      {glow && <circle cx="20" cy="40" r="17" fill="rgba(231,184,91,0.18)" />}
      <line x1="20" y1="0" x2="20" y2="9" stroke={GOLD} strokeWidth="2" />
      <rect x="13" y="9" width="14" height="5" rx="2" fill={GOLD_DEEP} />
      <path d="M12 16 Q 6 30 8 40 Q 10 52 20 56 Q 30 52 32 40 Q 34 30 28 16 Z" fill={RED_DEEP} stroke={GOLD} strokeWidth="1.8" />
      <line x1="14" y1="22" x2="26" y2="22" stroke={GOLD} strokeWidth="1.2" opacity="0.7" />
      <line x1="12.5" y1="30" x2="27.5" y2="30" stroke={GOLD} strokeWidth="1.2" opacity="0.7" />
      <line x1="12.5" y1="38" x2="27.5" y2="38" stroke={GOLD} strokeWidth="1.2" opacity="0.7" />
      <ellipse cx="20" cy="44" rx="5" ry="7" fill="rgba(246,220,157,0.95)" />
      <ellipse cx="20" cy="46" rx="2.4" ry="3.6" fill="#fff8e6" />
      <rect x="14" y="55" width="12" height="4" rx="2" fill={GOLD_DEEP} />
    </svg>
  )
}

export function Star8({ size = 16, className = '', color = GOLD }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.6">
        <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
        <rect x="6" y="6" width="12" height="12" />
      </g>
      <circle cx="12" cy="12" r="2" fill={color} />
    </svg>
  )
}

export function SwordsIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g stroke={GOLD} strokeWidth="4" strokeLinecap="round">
        <line x1="14" y1="50" x2="46" y2="14" />
        <line x1="50" y1="50" x2="18" y2="14" />
      </g>
      <g stroke={GOLD_DEEP} strokeWidth="6" strokeLinecap="round">
        <line x1="10" y1="54" x2="17" y2="47" />
        <line x1="54" y1="54" x2="47" y2="47" />
      </g>
      <circle cx="32" cy="32" r="6" fill={RED_DEEP} stroke={GOLD} strokeWidth="2" />
    </svg>
  )
}

export function DivanBook({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="10" y="8" width="44" height="48" rx="5" fill={RED_DEEP} stroke={GOLD} strokeWidth="2" />
      <rect x="15" y="13" width="34" height="38" rx="3" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.6" />
      <rect x="26" y="8" width="3" height="48" fill={GOLD_DEEP} opacity="0.85" />
      <g fill="none" stroke={GOLD_SOFT} strokeWidth="1.4">
        <rect x="33" y="24" width="10" height="10" transform="rotate(45 38 29)" />
        <circle cx="38" cy="29" r="2" fill={GOLD_SOFT} stroke="none" />
      </g>
      <g stroke={GOLD_SOFT} strokeWidth="1.2" opacity="0.75">
        <line x1="33" y1="18" x2="44" y2="18" />
        <line x1="33" y1="42" x2="44" y2="42" />
      </g>
    </svg>
  )
}

export function Crown({ size = 64, className = '' }) {
  return (
    <svg className={className} width={size} height={size * 0.75} viewBox="0 0 80 60" aria-hidden="true">
      <defs>
        <linearGradient id="crown-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_SOFT} />
          <stop offset="100%" stopColor={GOLD_DEEP} />
        </linearGradient>
      </defs>
      <path d="M10 50 L 16 20 L 30 36 L 40 10 L 50 36 L 64 20 L 70 50 Z" fill="url(#crown-g)" stroke={GOLD_DEEP} strokeWidth="2" />
      <rect x="10" y="50" width="60" height="7" rx="3" fill={GOLD_DEEP} />
      <circle cx="16" cy="19" r="3.2" fill={RED} />
      <circle cx="40" cy="9" r="3.6" fill={RED} />
      <circle cx="64" cy="19" r="3.2" fill={RED} />
    </svg>
  )
}

export function Trophy({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 10 h24 v10 a12 12 0 0 1 -24 0 Z" fill="url(#crown-g2)" stroke={GOLD_DEEP} strokeWidth="1.6" />
      <path d="M20 12 h-7 a9 9 0 0 0 9 12" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <path d="M44 12 h7 a9 9 0 0 1 -9 12" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <rect x="29" y="30" width="6" height="9" fill={GOLD_DEEP} />
      <path d="M22 46 h20 l3 8 H19 Z" fill="url(#crown-g2)" stroke={GOLD_DEEP} strokeWidth="1.4" />
      <defs>
        <linearGradient id="crown-g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_SOFT} />
          <stop offset="100%" stopColor={GOLD_DEEP} />
        </linearGradient>
      </defs>
      <path d="M28 18 q4 5 8 0" fill="none" stroke="#fff8e6" strokeWidth="2" />
    </svg>
  )
}

export function Snowfall() {
  const [flakes, setFlakes] = useState([])
  // the landing screen gets a proper snowstorm, the rest a light dusting
  const pathname = usePathname()
  const count = pathname === '/' ? 90 : 24

  useEffect(() => {
    setFlakes(Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 3 + Math.random() * 6,
      duration: 10 + Math.random() * 14,
      delay: -Math.random() * 24,
      drift: (Math.random() - 0.5) * 90,
      opacity: 0.22 + Math.random() * 0.55,
    })))
  }, [count])
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map(f => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
