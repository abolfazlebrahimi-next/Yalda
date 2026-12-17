'use client'
// app/page.jsx — landing (screen 1): collage hero, nickname, two game modes
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { BoyReading, GirlTrophy, GirlLaptop, Spark } from '@/components/characters'
import { LightHead, TabBar, Divider, TrophyIcon } from '@/components/light'
import { getIdentity, saveNickname } from '@/lib/identity'
import { saveNickname as syncToServer } from '@/lib/api'

export default function LandingPage() {
  const router = useRouter()
  const [nickname, setNickname] = useState('')
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const id = getIdentity()
    if (id.nickname) setNickname(id.nickname)
  }, [])

  const go = (path) => {
    const v = (nickname || '').trim()
    if (v.length < 2) {
      setShake(true)
      setTimeout(() => setShake(false), 450)
      inputRef.current?.focus()
      return
    }
    saveNickname(v)
    syncToServer(getIdentity().playerId, v)
    router.push(path)
  }

  return (
    <main className="lp">
      <div className="lp-inner lp-fadein">
        <LightHead />

        {/* ---- hero collage ---- */}
        <section className="hero-grid" aria-label="حالت‌های بازی">
          <div className="tile tile--red">
            <div>
              <span className="tile-badge">رایگان</span>
              <span className="tile-label">بازی کن، امتیاز بگیر، ببر</span>
            </div>
            <BoyReading size={176} className="tile-art" />
          </div>
          <div className="hero-col">
            <div className="tile tile--green">
              <span className="tile-label">چالش با خانواده</span>
              <GirlTrophy size={98} className="tile-art tile-art--sm" />
            </div>
            <div className="tile tile--mint">
              <span className="tile-label">در لحظه، با دوستان</span>
              <GirlLaptop size={98} className="tile-art tile-art--sm" />
            </div>
          </div>
        </section>

        {/* ---- value proposition ---- */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="lp-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Spark size={13} /> شب یلدا، وقت قهرمان شدنه
          </span>
          <h1 className="lp-h1">
            با بازی، <em>دانش</em> و مهارت بساز
          </h1>
          <p className="lp-sub">
            پرسش‌های شاهنامه، نبرد تن‌به‌تن و رقابت خانوادگی؛ بدون ثبت‌نام و شماره.
            فقط یک لقب حماسی کافی است.
          </p>
        </section>

        {/* ---- nickname ---- */}
        <div className="nick-card">
          <label className="nick-label" htmlFor="nick">لقب قهرمانی تو</label>
          <input
            id="nick"
            ref={inputRef}
            className={`nick-input ${shake ? 'shake-soft' : ''}`}
            placeholder="مثلاً: رستمِ کوچهٔ ما"
            maxLength={24}
            value={nickname}
            onChange={e => setNickname(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') go('/duel') }}
          />
          <p className="nick-hint">
            روی همین دستگاه ذخیره می‌شود؛ رتبه‌ات با همین لقب در تالار قهرمانان ثبت می‌شود.
          </p>
        </div>

        {/* ---- actions ---- */}
        <div className="lp-actions">
          <button className="lp-btn lp-btn--red lp-btn--full" onClick={() => go('/duel')}>
            شروع بازی
          </button>
          <button className="lp-btn lp-btn--outline lp-btn--full" onClick={() => go('/family')}>
            ساخت اتاق خانوادگی
          </button>
        </div>

        <Divider>یا</Divider>

        <Link href="/leaderboard" className="me-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div>
            <div className="k">تالار قهرمانان</div>
            <div className="v">جدول جهانی نبردها</div>
          </div>
          <TrophyIcon width={22} height={22} />
        </Link>

        <p className="lp-note" style={{ margin: 0 }}>
          هر نبرد <b>۱۰ پرسش</b> دارد؛ هر پاسخ درست <b>۱۰۰ امتیاز</b> و تا <b>۳۰ امتیاز</b> پاداش سرعت.
          امتیازهای اتاق خانوادگی از جدول جهانی جدا است.
        </p>
      </div>

      <TabBar active="home" />
    </main>
  )
}
