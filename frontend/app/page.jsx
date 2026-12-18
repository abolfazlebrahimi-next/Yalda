'use client'
// app/page.jsx — home, fitted to one screen: two equal mode cards + one wide card.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getIdentity, isSignedIn, fullName } from '@/lib/identity'
import { resolveAvatar } from '@/lib/avatars'
import { TabBar, Avatar, UsersIcon } from '@/components/light'

/** little lightning bolt for the quick-duel badge */
function BoltIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 2 4.8 13.2h5.4L9.9 22l8.9-11.4h-5.6z" />
    </svg>
  )
}

/** gold chevron at the end of every card button (points forward in RTL) */
function Chevron(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M15 5 8 12l7 7" />
    </svg>
  )
}

export default function LandingPage() {
  const router = useRouter()
  const [me, setMe] = useState(null)

  useEffect(() => { setMe(getIdentity()) }, [])

  const signedIn = Boolean(me && isSignedIn(me))
  const avatar = resolveAvatar(me?.avatar, me?.playerId)
  const label = fullName(me) || me?.nickname || ''

  const go = path => router.push(signedIn ? path : `/login?next=${path}`)

  return (
    <main className="home home--modes">
      <section className="modes" aria-label="حالت‌های بازی">
        <div className="modes-top">
          <Link href={signedIn ? '/profile' : '/login'} className="home-user">
            <Avatar avatar={avatar} size={32} />
            <span>
              <b>{signedIn ? (label || 'پهلوان') : 'ورود / ثبت‌نام'}</b>
              {!signedIn && <i>با شمارهٔ موبایل</i>}
            </span>
          </Link>
        </div>

        <div className="modes-hero">
          <h1 className="modes-title">هفت‌خوان یلدا</h1>
          <div className="modes-brand">
            <img className="modes-logo" src="/art/logo.webp" alt="هفت‌خوان یلدا" width={160} height={160} loading="eager" />
            <span className="modes-year">شب یلدا ۱۴۰۵</span>
          </div>
        </div>

        <div className="modes-board">
        <div className="modes-grid">
          <button
            type="button"
            className="mode-card mode-card--duel"
            onClick={() => go('/duel')}
            aria-label="نبرد تن‌به‌تن — ورود به نبرد"
          >
            <img src="/art/card-duel.webp?v=4" alt="نبرد تن‌به‌تن — رقابت سریع" width={760} height={838} loading="eager" />
          </button>

          <button
            type="button"
            className="mode-card mode-card--family"
            onClick={() => go('/family')}
            aria-label="رقابت خانوادگی — ساخت اتاق"
          >
            <img src="/art/card-family.webp?v=4" alt="رقابت خانوادگی — با خانواده" width={760} height={838} loading="eager" />
          </button>
        </div>

        <button
          type="button"
          className="mode-wide"
          onClick={() => router.push('/leaderboard')}
          aria-label="تالار قهرمانان — دیدن جدول رتبه‌ها"
        >
          <img className="mode-wide-art" src="/art/podium.webp" alt="" width={1000} height={570} loading="lazy" />
          <span className="mode-wide-body">
            <b>تالار قهرمانان</b>
            <span className="mode-wide-sub">جدول برترین‌های هفت‌خوان یلدا</span>
          </span>
          <span className="mode-cta mode-cta--pill">
            مشاهده جدول
            <Chevron />
          </span>
        </button>
        </div>

      </section>

      <TabBar active="home" />
    </main>
  )
}
