'use client'
// app/profile/page.jsx — کارت قهرمانی، انتخاب چهره و اطلاعات حساب
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LightHead, TabBar, SectionHead, Avatar } from '@/components/light'
import { getIdentity, saveProfile, signOut, isSignedIn, fullName, maskPhone } from '@/lib/identity'
import { PRESET_AVATARS, avatarForPlayer, resolveAvatar } from '@/lib/avatars'
import { getLeaderboard } from '@/lib/api'
import { faDigits, faNumber } from '@/lib/fa'

export default function ProfilePage() {
  const router = useRouter()
  const [me, setMe] = useState(null)
  const [stats, setStats] = useState(null)
  const [sheet, setSheet] = useState(null) // null | 'name' | 'exit'
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [toast, setToast] = useState('')
  const [pop, setPop] = useState(false)
  const firstRef = useRef(null)

  useEffect(() => {
    const id = getIdentity()
    setMe(id)
    setFirstName(id.firstName || '')
    setLastName(id.lastName || '')
    getLeaderboard(1, 20).then(d => setStats(d?.me || null)).catch(() => setStats(null))
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1600)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    if (sheet === 'name') setTimeout(() => firstRef.current?.focus(), 260)
  }, [sheet])

  const signed = Boolean(me && isSignedIn(me))
  const avatar = useMemo(() => resolveAvatar(me?.avatar, me?.playerId), [me])
  const defaultAvatar = useMemo(() => avatarForPlayer(me?.playerId || ''), [me?.playerId])
  const name = fullName(me) || me?.nickname || 'مهمانِ میدان'
  const handle = (me?.playerId || '').slice(0, 10)

  const pick = id => {
    const next = saveProfile({ avatar: id })
    setMe(next)
    setPop(true)
    setTimeout(() => setPop(false), 420)
    setToast('چهره به‌روز شد')
  }

  const saveName = () => {
    if (firstName.trim().length < 2) return
    const next = saveProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nickname: firstName.trim(),
    })
    setMe(next)
    setSheet(null)
    setToast('نام ذخیره شد')
  }

  return (
    <main className="lp pf-page">
      <div className="lp-inner lp-fadein">
        <LightHead chip={signed ? 'حساب فعال' : 'مهمان'} />

        {/* ---------------- hero ---------------- */}
        <section className="pf-hero" style={{ '--tint': avatar.bg, '--ring': avatar.ring }}>
          <span className="pf-hero-glow" />
          <div className={`pf-av-wrap ${pop ? 'is-pop' : ''}`}>
            <Avatar avatar={avatar} size={104} className="pf-hero-av" />
            {signed && <span className="pf-av-badge">✓</span>}
          </div>

          <h1>{name}</h1>
          <p className="pf-hero-motto">{avatar.name} · {avatar.motto}</p>
          {handle && <span className="pf-handle" dir="ltr">@{handle}</span>}

          <div className="pf-hero-stats">
            <div><b>{stats ? faDigits(stats.rank) : '—'}</b><span>رتبه</span></div>
            <div><b>{stats ? faNumber(stats.elo) : '—'}</b><span>امتیاز</span></div>
            <div><b>{stats ? faDigits(stats.wins) : '—'}</b><span>برد</span></div>
            <div><b>{stats ? faDigits(stats.losses) : '—'}</b><span>باخت</span></div>
          </div>

          {!signed ? (
            <Link href="/login?next=/profile" className="lp-btn lp-btn--red lp-btn--full pf-hero-cta">
              ورود با شمارهٔ موبایل
            </Link>
          ) : (
            <div className="pf-hero-actions">
              <button className="lp-btn lp-btn--outline" onClick={() => setSheet('name')}>
                ویرایش نام
              </button>
              <button className="lp-btn lp-btn--ghost" onClick={() => setSheet('exit')}>
                خروج
              </button>
            </div>
          )}
        </section>

        {/* ---------------- faces ---------------- */}
        <section className="lp-section">
          <SectionHead title="چهرهٔ تو" action={`${faDigits(PRESET_AVATARS.length)} پروفایل آماده`} />
          <div className="pf-grid">
            {PRESET_AVATARS.map(a => {
              const on = a.id === avatar.id
              const isDefault = a.id === defaultAvatar.id
              return (
                <button
                  key={a.id}
                  className={`pf-card ${on ? 'is-on' : ''}`}
                  style={{ background: a.bg, '--ring': a.ring }}
                  onClick={() => pick(a.id)}
                  aria-pressed={on}
                >
                  {isDefault && <span className="pf-badge">پیش‌فرض تو</span>}
                  <span className="pf-card-img"><img src={a.face} alt={a.name} loading="lazy" /></span>
                  <span className="pf-card-txt">
                    <b>{a.name}</b>
                    <i>{a.motto}</i>
                  </span>
                  {on && <span className="pf-check">✓</span>}
                </button>
              )
            })}
          </div>
          <div className="pf-actions">
            <button className="lp-btn lp-btn--ghost" onClick={() => pick(defaultAvatar.id)}>
              پروفایل پیش‌فرض من
            </button>
            <Link href="/login?next=/profile" className="lp-btn lp-btn--outline">
              ورود با شمارهٔ دیگر
            </Link>
          </div>
        </section>

        {/* ---------------- account ---------------- */}
        <section className="lp-section">
          <SectionHead title="اطلاعات حساب" action={signed ? 'ویرایش' : 'خالی'} />
          <div className="pf-info">
            <div className="pf-info-row">
              <span>نام و نام خانوادگی</span>
              <b>{fullName(me) || '—'}</b>
            </div>
            <div className="pf-info-row">
              <span>شمارهٔ موبایل</span>
              <b dir="ltr">{me?.phone ? faDigits(maskPhone(me.phone)) : '—'}</b>
            </div>
            <div className="pf-info-row">
              <span>شناسهٔ بازیکن</span>
              <b dir="ltr" className="pf-code">{handle ? handle + '…' : '—'}</b>
            </div>
            <div className="pf-info-row">
              <span>وضعیت</span>
              <b className={signed ? 'pf-ok' : 'pf-off'}>{signed ? 'تأییدشده با کد پیامکی' : 'بدون ورود'}</b>
            </div>
          </div>

          {!signed && (
            <Link href="/login?next=/profile" className="lp-btn lp-btn--red lp-btn--full" style={{ marginTop: 10 }}>
              ثبت‌نام با شمارهٔ موبایل
            </Link>
          )}
        </section>

        {/* ---------------- shortcuts ---------------- */}
        <section className="lp-section">
          <SectionHead title="برو به میدان" action="میان‌بُر" />
          <div className="pf-links">
            <Link href="/duel" className="pf-link pf-link--red">
              <span className="pf-link-ico">⚔️</span>
              <span className="pf-link-txt"><b>نبرد تن‌به‌تن</b><i>حریف آنلاین، ده پرسش مشترک</i></span>
              <span className="pf-link-arrow">‹</span>
            </Link>
            <Link href="/family" className="pf-link pf-link--green">
              <span className="pf-link-ico">👨‍👩‍👧</span>
              <span className="pf-link-txt"><b>اتاق خانوادگی</b><i>دعوت خانواده با کد اتاق</i></span>
              <span className="pf-link-arrow">‹</span>
            </Link>
            <Link href="/leaderboard" className="pf-link pf-link--amber">
              <span className="pf-link-ico">🏆</span>
              <span className="pf-link-txt"><b>تالار قهرمانان</b><i>جایگاه این ماه تو</i></span>
              <span className="pf-link-arrow">‹</span>
            </Link>
          </div>
        </section>

        <p className="lp-note">
          چهرهٔ پیش‌فرض هر دستگاه از روی شناسهٔ آن انتخاب می‌شود؛ هر چهره‌ای بگذاری همان می‌ماند.
          تصویرها رندرهای سه‌بعدیِ ساختهٔ خودمان هستند.
        </p>
      </div>

      {toast && <div className="pf-toast">{toast} ✓</div>}

      {/* ---------------- name sheet ---------------- */}
      {sheet === 'name' && (
        <div className="sheet-backdrop" role="dialog" aria-modal="true" onClick={() => setSheet(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-grip" />
            <h2>نام و نام خانوادگی</h2>
            <p>همین نام در تالار قهرمانان و اتاق خانوادگی دیده می‌شود.</p>
            <label className="pf-edit">
              <span>نام</span>
              <input ref={firstRef} className="nick-input" value={firstName} maxLength={20} onChange={e => setFirstName(e.target.value)} />
            </label>
            <label className="pf-edit">
              <span>نام خانوادگی</span>
              <input className="nick-input" value={lastName} maxLength={20} onChange={e => setLastName(e.target.value)} onKeyDown={e => e.key === 'Enter' && saveName()} />
            </label>
            <button className="lp-btn lp-btn--red lp-btn--full" onClick={saveName}>ذخیره</button>
            <button className="lp-btn lp-btn--ghost lp-btn--full" onClick={() => setSheet(null)}>انصراف</button>
          </div>
        </div>
      )}

      {/* ---------------- sign-out sheet ---------------- */}
      {sheet === 'exit' && (
        <div className="sheet-backdrop" role="dialog" aria-modal="true" onClick={() => setSheet(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-grip" />
            <h2>خروج از حساب؟</h2>
            <p>امتیازها و رتبهٔ این دستگاه می‌ماند؛ فقط نام و شماره پاک می‌شود.</p>
            <button
              className="lp-btn lp-btn--red lp-btn--full"
              onClick={() => { signOut(); setSheet(null); setMe(getIdentity()); router.push('/') }}
            >
              خروج از حساب
            </button>
            <button className="lp-btn lp-btn--ghost lp-btn--full" onClick={() => setSheet(null)}>بمانم</button>
          </div>
        </div>
      )}

      <TabBar active="profile" />
    </main>
  )
}
