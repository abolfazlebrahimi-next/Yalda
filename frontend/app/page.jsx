'use client'
// app/page.jsx — home: two equal mode cards built in our own type (artwork only
// from the campaign images) + one wide leaderboard card.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getIdentity, isSignedIn, fullName } from '@/lib/identity'
import { resolveAvatar } from '@/lib/avatars'
import { TabBar, Avatar, UsersIcon } from '@/components/light'
import SocialSheet from '@/components/social-sheet'

/** little lightning bolt for the quick-duel badge */
function BoltIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 2 4.8 13.2h5.4L9.9 22l8.9-11.4h-5.6z" />
    </svg>
  )
}

/** gold chevron used at the end of every card button */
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
  const [social, setSocial] = useState(false)

  useEffect(() => { setMe(getIdentity()) }, [])

  const signedIn = Boolean(me && isSignedIn(me))
  const avatar = resolveAvatar(me?.avatar, me?.playerId)
  const label = fullName(me) || me?.nickname || ''

  const go = path => router.push(signedIn ? path : `/login?next=${path}`)

  return (
    <main className="home">
      {/* ---------------- modes ---------------- */}
      <section className="modes" aria-label="حالت‌های بازی">
        <div className="modes-top">
          <Link href={signedIn ? '/profile' : '/login'} className="home-user">
            <Avatar avatar={avatar} size={34} />
            <span>
              <b>{signedIn ? (label || 'پهلوان') : 'ورود / ثبت‌نام'}</b>
              {!signedIn && <i>با شمارهٔ موبایل</i>}
            </span>
          </Link>
          <span className="modes-year">شب یلدا ۱۴۰۵</span>
        </div>

        <div className="modes-head">
          <img className="modes-logo" src="/art/logo.webp" alt="هفت‌خوان یلدا" width={64} height={34} />
          <span className="modes-brand">
            <b>هفت‌خوان یلدا</b>
            <span>بازی. یادگیری. رشد</span>
          </span>
        </div>

        {/* two equal cards — same shape, own type, real buttons */}
        <div className="modes-grid">
          <button
            type="button"
            className="mode-card mode-card--family"
            onClick={() => go('/family')}
            aria-label="رقابت خانوادگی — ساخت اتاق"
          >
            <img className="mode-card-art" src="/art/mode-family.webp" alt="" width={760} height={449} loading="eager" />
            <span className="mode-card-scrim" aria-hidden="true" />
            <span className="mode-badge">
              <UsersIcon />
              با خانواده
            </span>
            <span className="mode-card-text">
              <b className="mode-card-title">رقابت خانوادگی</b>
              <span className="mode-card-sub">ساختن دنیای محبت و دوستان</span>
              <span className="mode-cta">
                ساخت اتاق
                <Chevron />
              </span>
            </span>
          </button>

          <button
            type="button"
            className="mode-card mode-card--duel"
            onClick={() => go('/duel')}
            aria-label="نبرد تن‌به‌تن — ورود به نبرد"
          >
            <img className="mode-card-art" src="/art/mode-duel.webp" alt="" width={760} height={518} loading="eager" />
            <span className="mode-card-scrim" aria-hidden="true" />
            <span className="mode-badge">
              <BoltIcon />
              رقابت سریع
            </span>
            <span className="mode-card-text">
              <b className="mode-card-title">نبرد تن‌به‌تن</b>
              <span className="mode-card-sub">رقابت با بازیکن‌های واقعی</span>
              <span className="mode-cta">
                ورود به نبرد
                <Chevron />
              </span>
            </span>
          </button>
        </div>

        {/* one wide card */}
        <button
          type="button"
          className="mode-wide"
          onClick={() => router.push('/leaderboard')}
          aria-label="تالار قهرمانان — دیدن جدول رتبه‌ها"
        >
          <img className="mode-wide-art" src="/art/podium.webp" alt="" width={1000} height={570} loading="lazy" />
          <span className="mode-wide-body">
            <img className="mode-wide-crown" src="/art/crown.webp" alt="" width={520} height={148} loading="lazy" />
            <b>تالار قهرمانان</b>
            <span>بهترین‌های امشب یلدا</span>
            <span className="mode-cta mode-cta--wide">
              دیدن جدول
              <Chevron />
            </span>
          </span>
        </button>
      </section>

      {/* ---------------- copy ---------------- */}
      <div className="home-body">
        <h1 className="intro-title">با بازی، دانش و مهارت بساز</h1>
        <p className="intro-lede">
          هفت پرسش (هفت‌خوان) در هر نبرد؛ با بازیکنان آنلاین بجنگ یا یک اتاق خانوادگی بساز و
          رتبه‌ات را در تالار قهرمانان بالا ببر.
        </p>
        <button type="button" className="home-social" onClick={() => setSocial(true)}>
          ما را در شبکه‌های اجتماعی دنبال کن
        </button>
      </div>

      <SocialSheet open={social} onClose={() => setSocial(false)} />

      <TabBar active="home" />
    </main>
  )
}
