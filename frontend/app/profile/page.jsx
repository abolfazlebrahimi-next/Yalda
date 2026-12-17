'use client'
// app/profile/page.jsx — کارت قهرمانی + انتخاب پروفایل آماده + اطلاعات حساب
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LightHead, TabBar, SectionHead, Avatar } from '@/components/light'
import { getIdentity, saveProfile, signOut, isSignedIn, fullName, maskPhone } from '@/lib/identity'
import { PRESET_AVATARS, avatarForPlayer, resolveAvatar, DEFAULT_AVATAR } from '@/lib/avatars'
import { getLeaderboard } from '@/lib/api'
import { faDigits, faNumber } from '@/lib/fa'

export default function ProfilePage() {
  const router = useRouter()
  const [me, setMe] = useState(null)
  const [stats, setStats] = useState(null)
  const [editing, setEditing] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const id = getIdentity()
    setMe(id)
    setFirstName(id.firstName || '')
    setLastName(id.lastName || '')
    getLeaderboard(1, 20).then(d => setStats(d?.me || null)).catch(() => setStats(null))
  }, [])

  const signed = Boolean(me && isSignedIn(me))
  const avatar = useMemo(() => resolveAvatar(me?.avatar, me?.playerId), [me])
  const defaultAvatar = useMemo(() => avatarForPlayer(me?.playerId || ''), [me?.playerId])
  const name = fullName(me) || me?.nickname || 'مهمانِ میدان'

  const pick = id => {
    const next = saveProfile({ avatar: id })
    setMe(next)
    setSaved(true)
    setTimeout(() => setSaved(false), 1400)
  }

  const saveName = () => {
    if (firstName.trim().length < 2) return
    const next = saveProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nickname: firstName.trim(),
    })
    setMe(next)
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 1600)
  }

  const doSignOut = () => {
    signOut()
    router.push('/')
  }

  return (
    <main className="lp pf-page">
      <div className="lp-inner lp-fadein">
        <LightHead chip={signed ? 'حساب فعال' : 'مهمان'} />

        {/* ---------------- hero card ---------------- */}
        <section className="pf-hero" style={{ '--tint': avatar.bg, '--ring': avatar.ring }}>
          <span className="pf-hero-glow" />
          <Avatar avatar={avatar} size={96} className="pf-hero-av" />
          <h1>{name}</h1>
          <p>{avatar.name} · {avatar.motto}</p>

          <div className="pf-hero-stats">
            <div><b>{stats ? faDigits(stats.rank) : '—'}</b><span>رتبه</span></div>
            <div><b>{stats ? faNumber(stats.elo) : '—'}</b><span>امتیاز</span></div>
            <div><b>{stats ? faDigits(stats.wins) : '—'}</b><span>برد</span></div>
            <div><b>{stats ? faDigits(stats.losses) : '—'}</b><span>باخت</span></div>
          </div>

          {!signed && (
            <Link href="/login" className="lp-btn lp-btn--red lp-btn--full pf-hero-cta">
              ورود با شمارهٔ موبایل
            </Link>
          )}
        </section>

        {saved && <div className="pf-toast">ذخیره شد ✓</div>}

        {/* ---------------- ready-made profiles ---------------- */}
        <section className="lp-section">
          <SectionHead title="پروفایل‌های آماده" action={`${faDigits(PRESET_AVATARS.length)} چهره`} />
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
                >
                  {isDefault && <span className="pf-badge">پیش‌فرض تو</span>}
                  {on && <span className="pf-check">✓</span>}
                  <img src={a.src} alt={a.name} loading="lazy" />
                  <b>{a.name}</b>
                  <span>{a.motto}</span>
                </button>
              )
            })}
          </div>
          <div className="pf-actions">
            <button className="lp-btn lp-btn--ghost" onClick={() => pick(defaultAvatar.id)}>
              پروفایل پیش‌فرض من
            </button>
            <button className="lp-btn lp-btn--outline" onClick={() => pick(PRESET_AVATARS.find(a => a.id === DEFAULT_AVATAR)?.id || 'thinker')}>
              چهرهٔ کلاسیک
            </button>
          </div>
        </section>

        {/* ---------------- account ---------------- */}
        <section className="lp-section">
          <SectionHead title="اطلاعات حساب" action={signed ? 'ویرایش' : 'خالی'} actionHref={signed ? undefined : '/login'} />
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
              <span>شناسهٔ دستگاه</span>
              <b dir="ltr" className="pf-code">{(me?.playerId || '').slice(0, 12)}…</b>
            </div>
          </div>

          {signed && !editing && (
            <div className="pf-actions">
              <button className="lp-btn lp-btn--red" onClick={() => setEditing(true)}>ویرایش نام</button>
              <button className="lp-btn lp-btn--ghost" onClick={doSignOut}>خروج از حساب</button>
            </div>
          )}

          {!signed && (
            <Link href="/login" className="lp-btn lp-btn--red lp-btn--full" style={{ marginTop: 10 }}>
              ثبت‌نام با شمارهٔ موبایل
            </Link>
          )}

          {editing && (
            <div className="pf-edit">
              <label>
                <span>نام</span>
                <input className="nick-input" value={firstName} maxLength={20} onChange={e => setFirstName(e.target.value)} />
              </label>
              <label>
                <span>نام خانوادگی</span>
                <input className="nick-input" value={lastName} maxLength={20} onChange={e => setLastName(e.target.value)} />
              </label>
              <div className="pf-actions">
                <button className="lp-btn lp-btn--red" onClick={saveName}>ذخیره</button>
                <button className="lp-btn lp-btn--ghost" onClick={() => setEditing(false)}>انصراف</button>
              </div>
            </div>
          )}
        </section>

        {/* ---------------- shortcuts ---------------- */}
        <section className="lp-section">
          <SectionHead title="برو به میدان" action="میان‌بُر" />
          <div className="pf-links">
            <Link href="/duel" className="pf-link pf-link--red">
              <b>نبرد تن‌به‌تن</b>
              <span>حریف آنلاین، ده پرسش مشترک</span>
            </Link>
            <Link href="/family" className="pf-link pf-link--green">
              <b>اتاق خانوادگی</b>
              <span>دعوت خانواده با کد اتاق</span>
            </Link>
            <Link href="/leaderboard" className="pf-link pf-link--amber">
              <b>تالار قهرمانان</b>
              <span>جایگاه این ماه تو</span>
            </Link>
          </div>
        </section>

        <p className="lp-note">
          پروفایل پیش‌فرض هر دستگاه از روی شناسهٔ آن انتخاب می‌شود؛ تا وقتی چهرهٔ دیگری نگذاری
          همان می‌ماند. تصویرها رندرهای سه‌بعدیِ ساختهٔ خودمان هستند.
        </p>
      </div>

      <TabBar active="profile" />
    </main>
  )
}
