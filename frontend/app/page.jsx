'use client'
// app/page.jsx — Yalda-night home: two equal mode cards + one wide leaderboard card
// (velvet & gold, exactly the composition the campaign posters use), then the
// short intro copy and the two brand tiles.
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getIdentity, isSignedIn, fullName } from '@/lib/identity'
import { resolveAvatar } from '@/lib/avatars'
import { TILE_FRIENDS_URI, TILE_SOCIAL_URI } from '@/lib/tile-images'
import { TabBar, Avatar } from '@/components/light'
import SocialSheet from '@/components/social-sheet'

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
      {/* ---------------- velvet modes block ---------------- */}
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

        {/* two equal cards */}
        <div className="modes-grid">
          <button
            type="button"
            className="mode-card"
            onClick={() => go('/family')}
            aria-label="رقابت خانوادگی — ساخت اتاق"
          >
            <img src="/art/mode-family.webp" alt="" width={760} height={1056} loading="eager" />
          </button>

          <button
            type="button"
            className="mode-card"
            onClick={() => go('/duel')}
            aria-label="نبرد تن‌به‌تن — ورود به نبرد"
          >
            <img src="/art/mode-duel.webp" alt="" width={806} height={1119} loading="eager" />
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
            <em>
              دیدن جدول
              <i aria-hidden="true">‹</i>
            </em>
          </span>
        </button>
      </section>

      {/* ---------------- copy + brand tiles ---------------- */}
      <div className="home-body">
        <h1 className="intro-title">با بازی، دانش و مهارت بساز</h1>
        <p className="intro-lede">
          هفت پرسش (هفت‌خوان) در هر نبرد؛ با بازیکنان آنلاین بجنگ یا یک اتاق خانوادگی بساز و
          رتبه‌ات را در تالار قهرمانان بالا ببر.
        </p>

        <div className="modes-extra">
          <a
            className="tile tile--friends tile--link"
            href="https://luko.ir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="چالش با دوستان"
          >
            <img className="art art--friends" src={TILE_FRIENDS_URI} alt="" width={240} height={400} />
            <span className="tile-strip">چالش با دوستان</span>
          </a>
          <button
            type="button"
            className="tile tile--trophy tile--btn"
            onClick={() => setSocial(true)}
            aria-label="ما را در شبکه‌های اجتماعی دنبال کنید"
          >
            <img className="art art--trophy" src={TILE_SOCIAL_URI} alt="" width={240} height={400} />
            <span className="tile-strip">ما را در شبکه‌ها دنبال کنید</span>
          </button>
        </div>
      </div>

      <SocialSheet open={social} onClose={() => setSocial(false)} />

      <TabBar active="home" />
    </main>
  )
}
