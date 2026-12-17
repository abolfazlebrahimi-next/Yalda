'use client'
// app/page.jsx — landing: logo, nickname entry, two game modes
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { TopBar, OrnamentDivider } from '@/components/ui'
import { PomegranateBig, Lantern, SwordsIcon, DivanBook, Star8 } from '@/components/art'
import { getIdentity, saveNickname } from '@/lib/identity'
import { saveNickname as syncToServer } from '@/lib/api'
import { faDigits } from '@/lib/fa'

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
    <main className="page">
      <TopBar />

      <div className="row center" style={{ marginTop: 6 }}>
        <PomegranateBig size={110} className="pome-float" />
      </div>

      <h1 className="h-display h-gold" style={{ marginTop: 2 }}>
        به میدان قهرمانان شاهنامه خوش آمدی!
      </h1>
      <p className="subtitle">اسم خودت رو بنویس و آماده نبرد شو.</p>

      <div className="card ornate mt-16">
        <label className="field-label" htmlFor="nick">نام یا لقب قهرمانی تو</label>
        <input
          id="nick"
          ref={inputRef}
          className={`input ${shake ? 'shake-input' : ''}`}
          placeholder="نام یا لقب قهرمانی تو..."
          maxLength={24}
          value={nickname}
          onChange={e => setNickname(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') go('/duel') }}
        />
        <p className="hint mt-8">بدون ثبت‌نام و شماره؛ فقط یک لقب حماسی کافی است. اسمت روی همین دستگاه ذخیره می‌شود.</p>
      </div>

      <div className="modes">
        <button className="mode-card" onClick={() => go('/duel')}>
          <div className="art"><SwordsIcon size={86} /></div>
          <h3>نبرد تن‌به‌تن</h3>
          <p>به‌صورت آنلاین با یک قهرمان واقعی رو‌به‌رو شو؛ مسابقه‌ی سریع با امتیاز رتبه‌بندی جهانی.</p>
          <span className="cta-row">شروع نبرد ←</span>
        </button>

        <button className="mode-card" onClick={() => go('/family')}>
          <div className="art" style={{ insetInlineEnd: -4, bottom: -8 }}>
            <div className="row" style={{ gap: 2 }}>
              <Lantern size={34} />
              <DivanBook size={72} />
            </div>
          </div>
          <h3>رقابت خانوادگی</h3>
          <p>یک اتاق بساز، کد دعوت را برای خانواده بفرست و زیر چراغ یلدا با هم رقابت کنید.</p>
          <span className="cta-row">ساخت اتاق یا پیوستن ←</span>
        </button>
      </div>

      <OrnamentDivider>
        <a href="/leaderboard" className="row" style={{ gap: 8, fontWeight: 800, color: 'var(--gold-soft)' }}>
          <Star8 size={14} />
          تالار قهرمانان (لیدربرد جهانی)
          <Star8 size={14} />
        </a>
      </OrnamentDivider>

      <div className="card-soft" style={{ textAlign: 'center' }}>
        <p className="hint" style={{ margin: 0 }}>
          «شب یلدا، وقت قهرمان شدنه!» — با پرسش‌های شاهنامه، شبِ بلند سال را با نبردِ دانایی گرم کن.
          <br />
          هر نبرد ۱۰ پرسش دارد؛ هر پاسخ درست ۱۰۰ امتیاز + پاداش سرعت تا ۳۰ امتیاز.
        </p>
      </div>

      <p className="hint center-text mt-12" style={{ fontSize: 11 }}>
        پرسش‌های این نسخه پیش‌نویس اولیه بانک شاهنامه هستند و به‌تدریج توسط تیم محتوا بازبینی می‌شوند.
      </p>
    </main>
  )
}
