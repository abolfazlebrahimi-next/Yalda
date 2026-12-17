'use client'
// app/page.jsx — onboarding screen: collage hero + headline + two CTAs (nickname in a bottom sheet)
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getIdentity, saveNickname } from '@/lib/identity'
import { saveNickname as syncToServer } from '@/lib/api'

export default function LandingPage() {
  const router = useRouter()
  const [nickname, setNickname] = useState('')
  const [sheetFor, setSheetFor] = useState(null) // null | '/duel' | '/family'
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const id = getIdentity()
    if (id.nickname) setNickname(id.nickname)
  }, [])

  useEffect(() => {
    if (!sheetFor) return
    const t = setTimeout(() => inputRef.current?.focus(), 260)
    return () => clearTimeout(t)
  }, [sheetFor])

  const start = (path) => {
    const saved = (nickname || '').trim()
    if (saved.length >= 2) {
      saveNickname(saved)
      syncToServer(getIdentity().playerId, saved)
      router.push(path)
      return
    }
    setSheetFor(path)
  }

  const confirm = () => {
    const v = (nickname || '').trim()
    if (v.length < 2) {
      setShake(true)
      setTimeout(() => setShake(false), 450)
      inputRef.current?.focus()
      return
    }
    saveNickname(v)
    syncToServer(getIdentity().playerId, v)
    const target = sheetFor || '/duel'
    setSheetFor(null)
    router.push(target)
  }

  return (
    <main className="intro">
      <div className="screen">
        {/* ---------------- collage hero ---------------- */}
        <section className="collage" aria-label="حالت‌های بازی">
          <Link href="/leaderboard" className="collage-dot" aria-label="تالار قهرمانان">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
              <path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 9M16 5.5h2.5A2.5 2.5 0 0 1 16 9" />
              <path d="M12 13v3.5M8.5 20h7M10 20l.5-3.5h3l.5 3.5" />
            </svg>
          </Link>

          <div className="tile tile--hero">
            <p className="words">
              بازی کن
              <br />
              ببر
              <br />
              یاد بگیر
            </p>
            <img className="art art--boy" src="/art/hero-boy.webp" alt="" width="501" height="719" />
            <span className="fun-pill"><i>★</i> بازی‌های جذاب</span>
          </div>

          <div className="stack">
            <div className="tile tile--friends">
              <img className="art art--friends" src="/art/hero-girl-question.webp" alt="" width="587" height="736" />
              <span className="tile-strip">چالش با دوستان، همین حالا</span>
            </div>
            <div className="tile tile--trophy">
              <img className="art art--trophy" src="/art/hero-girl-trophy.webp" alt="" width="553" height="738" />
            </div>
          </div>
        </section>

        {/* ---------------- copy ---------------- */}
        <h1 className="intro-title">
          با بازی، دانش و مهارت بساز
        </h1>
        <p className="intro-lede">
          ده پرسش شاهنامه در هر نبرد؛ با بازیکنان آنلاین بجنگ یا یک اتاق خانوادگی بساز و
          رتبه‌ات را در تالار قهرمانان بالا ببر.
        </p>

        {/* ---------------- actions ---------------- */}
        <div className="intro-actions">
          <button className="lp-btn lp-btn--red lp-btn--full intro-cta" onClick={() => start('/duel')}>
            شروع بازی
          </button>
          <button className="lp-btn lp-btn--outline lp-btn--full intro-cta" onClick={() => start('/family')}>
            ساخت اتاق خانوادگی
          </button>
        </div>

        <p className="intro-foot">شاهنامه‌باز · میزبان لوکو</p>
      </div>

      {/* ---------------- nickname sheet ---------------- */}
      {sheetFor && (
        <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="لقب قهرمانی" onClick={() => setSheetFor(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-grip" />
            <h2>لقب قهرمانی‌ات چیست؟</h2>
            <p>
              بدون ثبت‌نام و شماره؛ فقط یک لقب حماسی. روی همین دستگاه ذخیره می‌شود و با همین
              نام در تالار قهرمانان دیده می‌شوی.
            </p>
            <input
              ref={inputRef}
              className={`nick-input ${shake ? 'shake-soft' : ''}`}
              placeholder="مثلاً: رستمِ کوچهٔ ما"
              maxLength={24}
              value={nickname}
              onChange={e => setNickname(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') confirm() }}
            />
            <button className="lp-btn lp-btn--red lp-btn--full" onClick={confirm}>
              بریم به میدان
            </button>
            <button className="lp-btn lp-btn--ghost lp-btn--full" onClick={() => setSheetFor(null)}>
              انصراف
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
