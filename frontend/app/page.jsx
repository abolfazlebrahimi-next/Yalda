'use client'
// app/page.jsx — full-screen onboarding: bento collage → headline → CTAs → nav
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
      {/* ---------------- full-bleed collage hero ---------------- */}
      <section className="collage collage--bleed" aria-label="حالت‌های بازی">
        <div className="tile tile--hero">
          <img className="art art--boy" src="/art/hero-boy.webp" alt="" width="501" height="719" />
          <span className="fun-pill"><i>★</i> بازی‌های جذاب</span>
          <Link href="/leaderboard" className="collage-dot" aria-label="تالار قهرمانان">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
              <path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 9M16 5.5h2.5A2.5 2.5 0 0 1 16 9" />
              <path d="M12 13v3.5M8.5 20h7M10 20l.5-3.5h3l.5 3.5" />
            </svg>
          </Link>
        </div>

        <div className="stack">
          <a
            className="tile tile--friends tile--link"
            href="https://luko.ir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="چالش با دوستان"
          >
            <img className="art art--friends" src={TILE_FRIENDS_URI} alt="" width="240" height="400" />
            <span className="tile-strip">چالش با دوستان</span>
          </a>
          <button
            type="button"
            className="tile tile--trophy tile--btn"
            onClick={() => setSocial(true)}
            aria-label="ما را در شبکه‌های اجتماعی دنبال کنید"
          >
            <img className="art art--trophy" src={TILE_SOCIAL_URI} alt="" width="240" height="400" />
            <span className="tile-strip">ما را در شبکه‌ها دنبال کنید</span>
          </button>
        </div>

        {/* floating brand + account row */}
        <div className="home-top">
          <Link href={signedIn ? '/profile' : '/login'} className="home-user">
            <Avatar avatar={avatar} size={34} />
            <span>
              <b>{signedIn ? (label || 'پهلوان') : 'ورود / ثبت‌نام'}</b>
              {!signedIn && <i>با شمارهٔ موبایل</i>}
            </span>
          </Link>
        </div>
      </section>

      {/* ---------------- copy + actions ---------------- */}
      <div className="home-body">
        <h1 className="intro-title">با بازی، دانش و مهارت بساز</h1>
        <p className="intro-lede">
          هفت پرسش (هفت‌خوان) در هر نبرد؛ با بازیکنان آنلاین بجنگ یا یک اتاق خانوادگی بساز و
          رتبه‌ات را در تالار قهرمانان بالا ببر.
        </p>

        <div className="intro-actions">
          <button className="lp-btn lp-btn--red lp-btn--full intro-cta" onClick={() => go('/duel')}>
            شروع بازی
          </button>
          <button className="lp-btn lp-btn--outline lp-btn--full intro-cta" onClick={() => go('/family')}>
            ساخت اتاق خانوادگی
          </button>
        </div>

      </div>

      <SocialSheet open={social} onClose={() => setSocial(false)} />

      <TabBar active="home" />
    </main>
  )
}
