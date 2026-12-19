'use client'
// components/light.jsx — shared chrome for the light, minimal red/green screens
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Spark } from './characters'
import { getIdentity, syncIdentity } from '@/lib/identity'
import { resolveAvatar } from '@/lib/avatars'

/* ------------------------------------------------------------------ icons */

export function HomeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5H9v5H5.5A1.5 1.5 0 0 1 4 19z" />
    </svg>
  )
}

export function SwordsIconSmall(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.5 3.5 21 3l-.5 6.5-8.7 8.7" />
      <path d="M9.5 3.5 3 3l.5 6.5 8.7 8.7" />
      <path d="M4 21l4-4M20 21l-4-4" />
    </svg>
  )
}

export function UsersIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.2 2.7-5.2 6-5.2S15 16.8 15 20" />
      <path d="M16 5.4a3.2 3.2 0 0 1 0 6.1M17.5 14.9c2.1.6 3.5 2.3 3.5 5.1" />
    </svg>
  )
}

export function TrophyIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 9M16 5.5h2.5A2.5 2.5 0 0 1 16 9" />
      <path d="M12 13v3.5M8.5 20h7M10 20l.5-3.5h3l.5 3.5" />
    </svg>
  )
}

/* ------------------------------------------------------------------ pieces */

/** brand row used on top of every light screen — chip={null} hides the tag pill */
export function LightHead({ chip = 'شب یلدا ۱۴۰۵' }) {
  return (
    <header className="lm-head">
      <div className="lm-brand">
        <img className="lm-logo" src="/art/logo.webp" alt="هفت‌خوان یلدا" width={64} height={34} />
        <span className="lm-brand-name">
          <b>هفت‌خوان یلدا</b>
          <span>بازی. یادگیری. رشد</span>
        </span>
      </div>
      {chip ? <span className="lm-chip"><i />{chip}</span> : null}
    </header>
  )
}

const TABS = [
  { href: '/', label: 'خانه', Icon: HomeIcon, key: 'home' },
  { href: '/duel', label: 'نبرد', Icon: SwordsIconSmall, key: 'duel' },
  { href: '/family', label: 'خانواده', Icon: UsersIcon, key: 'family' },
  { href: '/leaderboard', label: 'تالار', Icon: TrophyIcon, key: 'board' },
  { href: '/profile', label: 'پروفایل', key: 'profile', avatar: true },
]

/** character portrait in a tinted disc — used by the nav, profile and pickers */
export function Avatar({ avatar, size = 40, className = '', style }) {
  return (
    <span
      className={`av ${className}`}
      style={{ width: size, height: size, background: avatar?.bg || '#F6F3EC', '--av-ring': avatar?.ring || 'var(--line-strong)', ...style }}
    >
      <img src={avatar?.face || avatar?.src || '/art/av-thinker.webp'} alt="" width={size} height={size} />
    </span>
  )
}

export function TabBar({ active = 'home' }) {
  const [me, setMe] = useState(null)
  const [pill, setPill] = useState({ x: 0, w: 0, on: false })
  const wrapRef = useRef(null)
  const avatar = resolveAvatar(me?.avatar, me?.playerId)

  useEffect(() => { setMe(getIdentity()) }, [])

  // one account sync per page load: bind the phone, adopt the canonical
  // account (same phone on any device = same player) and refresh the bar
  useEffect(() => { syncIdentity().then(setMe).catch(() => {}) }, [])

  // slide the active pill under the current tab (measured, so it also survives resize / RTL)
  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current
      if (!wrap) return
      const el = wrap.querySelector(`[data-tab="${active}"]`)
      if (!el) return
      const a = el.getBoundingClientRect()
      const b = wrap.getBoundingClientRect()
      setPill({ x: a.left - b.left, w: a.width, on: true })
    }
    measure()
    const t = setTimeout(measure, 260) // after fonts/paint settle
    window.addEventListener('resize', measure)
    return () => { clearTimeout(t); window.removeEventListener('resize', measure) }
  }, [active, avatar.id])

  return (
    <nav className="lp-tabs" aria-label="ناوبری اصلی">
      <div className="lp-tabs-inner lp-tabs-inner--5" ref={wrapRef}>
        <span
          className="lp-tabs-pill"
          style={{
            transform: `translateX(${pill.x}px)`,
            width: pill.w ? `${pill.w}px` : 0,
            opacity: pill.on ? 1 : 0,
          }}
        />
        {TABS.map(({ href, label, Icon, key, avatar: isAvatar }) => (
          <Link
            key={key}
            href={href}
            data-tab={key}
            className={`lp-tab ${active === key ? 'lp-tab--active' : ''}`}
          >
            {isAvatar ? <Avatar avatar={avatar} size={22} className="av--nav" /> : <Icon />}
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

/** small decorative row: line · label · line */
export function Divider({ children }) {
  return <div className="lp-divider">{children}</div>
}

export function SectionHead({ title, action, actionHref }) {
  return (
    <div className="lp-section-head">
      <h2>{title}</h2>
      {action ? (actionHref ? <Link href={actionHref}>{action}</Link> : <span>{action}</span>) : null}
    </div>
  )
}

export { Spark }
