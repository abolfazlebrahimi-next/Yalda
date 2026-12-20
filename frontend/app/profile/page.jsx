'use client'
// app/profile/page.jsx — کارت قهرمانی، انتخاب چهره و اطلاعات حساب
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LightHead, TabBar, SectionHead, Avatar } from '@/components/light'
import { getIdentity, saveProfile, signOut, isSignedIn, fullName, maskPhone } from '@/lib/identity'
import { PRESET_AVATARS, resolveAvatar } from '@/lib/avatars'
import { getLeaderboard } from '@/lib/api'
import { faDigits, faNumber } from '@/lib/fa'
import { AUDIO_DEFAULTS, readAudioSettings, writeAudioSettings } from '@/components/sound-manager'

export default function ProfilePage() {
  const router = useRouter()
  const [me, setMe] = useState(null)
  const [stats, setStats] = useState(null)
  const [sheet, setSheet] = useState(null) // null | 'name' | 'exit'
  const [firstName, setFirstName] = useState('')
  const [toast, setToast] = useState('')
  const [pop, setPop] = useState(false)
  const [audioSettings, setAudioSettings] = useState(AUDIO_DEFAULTS)
  const nameRef = useRef(null)

  useEffect(() => {
    const id = getIdentity()
    setMe(id)
    setFirstName(id.firstName || id.nickname || '')
    setAudioSettings(readAudioSettings())
    getLeaderboard(1, 20).then(d => setStats(d?.me || null)).catch(() => setStats(null))
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1600)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    if (sheet === 'name') setTimeout(() => nameRef.current?.focus(), 260)
  }, [sheet])

  const signed = Boolean(me && isSignedIn(me))
  const avatar = useMemo(() => resolveAvatar(me?.avatar, me?.playerId), [me])
  const name = fullName(me) || me?.nickname || 'مهمانِ میدان'
  const openNameSheet = () => {
    setFirstName(me?.firstName || me?.nickname || '')
    setSheet('name')
  }

  const pick = async id => {
    const next = await saveProfile({ avatar: id })
    setMe(next)
    setPop(true)
    setTimeout(() => setPop(false), 420)
    setToast('چهره به‌روز شد')
  }

  const toggleAudioSetting = key => {
    setAudioSettings(current => {
      const next = writeAudioSettings({ ...current, [key]: !current[key] })
      return next
    })
  }

  const saveName = async () => {
    if (firstName.trim().length < 2) return
    // rename:true — the player intentionally changed the name from the profile
    const next = await saveProfile({ firstName: firstName.trim(), nickname: firstName.trim() }, { rename: true })
    setMe(next)
    setSheet(null)
    setToast('نام ذخیره شد')
  }

  const exit = () => {
    signOut()
    setSheet(null)
    setMe(getIdentity())
    setToast('از حساب خارج شدی')
    router.push('/')
  }

  return (
    <main className="lp pf-page">
      <div className="lp-inner lp-fadein">
        <LightHead chip={null} />

        {/* ---------------- hero ---------------- */}
        <section className="pf-hero" style={{ '--tint': avatar.bg, '--ring': avatar.ring }}>
          <div className={`pf-av-wrap ${pop ? 'is-pop' : ''}`}>
            <Avatar avatar={avatar} size={104} className="pf-hero-av" />
          </div>

          <h1>{name}</h1>
          <p className="pf-hero-motto">چهرهٔ {avatar.name} · {avatar.motto}</p>

          <div className="pf-hero-stats">
            <div><b>{stats ? faDigits(stats.rank) : '—'}</b><span>رتبه</span></div>
            <div><b>{stats ? faNumber(stats.elo) : '—'}</b><span>امتیاز</span></div>
            <div><b>{stats ? faDigits(stats.wins) : '—'}</b><span>برد</span></div>
            <div><b>{stats ? faDigits(stats.losses) : '—'}</b><span>باخت</span></div>
          </div>

          {!signed && (
            <Link href="/login?next=/profile" className="lp-btn lp-btn--red lp-btn--full pf-hero-cta">
              ورود با شمارهٔ موبایل
            </Link>
          )}
        </section>

        {/* ---------------- faces ---------------- */}
        <section className="lp-section">
          <SectionHead title="چهرهٔ تو" action={`${faDigits(PRESET_AVATARS.length)} چهره`} />
          <div className="pf-grid">
            {PRESET_AVATARS.map(a => {
              const on = a.id === avatar.id
              return (
                <button
                  key={a.id}
                  type="button"
                  className={`pf-card ${on ? 'is-on' : ''}`}
                  style={{ '--ring': a.ring }}
                  onClick={() => pick(a.id)}
                  aria-pressed={on}
                  aria-label={a.name}
                >
                  <span className="pf-card-img">
                    <img src={a.face} alt="" loading="lazy" />
                  </span>
                  <b className="pf-card-name">{a.name}</b>
                </button>
              )
            })}
          </div>
          {!signed && (
            <div className="pf-actions">
              <Link href="/login?next=/profile" className="lp-btn lp-btn--outline">
                ورود با شمارهٔ موبایل
              </Link>
            </div>
          )}
        </section>

        {/* ---------------- audio preferences ---------------- */}
        <section className="lp-section pf-audio-section">
          <SectionHead title="تنظیمات صدا" />
          <div className="pf-audio-card">
            <button type="button" className="pf-audio-toggle" aria-pressed={audioSettings.music} onClick={() => toggleAudioSetting('music')}>
              <span className="pf-audio-icon" aria-hidden="true">♫</span>
              <span className="pf-audio-copy"><b>موسیقی پس‌زمینه</b><small>آوای ابوعطا · صدای کم</small></span>
              <span className={`pf-audio-switch ${audioSettings.music ? 'is-on' : ''}`} aria-hidden="true"><i /></span>
            </button>
            <button type="button" className="pf-audio-toggle" aria-pressed={audioSettings.buttons} onClick={() => toggleAudioSetting('buttons')}>
              <span className="pf-audio-icon" aria-hidden="true">♪</span>
              <span className="pf-audio-copy"><b>صدای دکمه‌ها</b><small>صدای کوتاه هنگام لمس دکمه‌ها</small></span>
              <span className={`pf-audio-switch ${audioSettings.buttons ? 'is-on' : ''}`} aria-hidden="true"><i /></span>
            </button>
          </div>
        </section>

        {/* ---------------- account ---------------- */}
        <section className="lp-section">
          <SectionHead title="اطلاعات حساب" />
          <div className="pf-info">
            <div className="pf-info-row">
              <span>نام</span>
              <b>{me?.firstName || me?.nickname || '—'}</b>
            </div>
            <div className="pf-info-row">
              <span>شمارهٔ موبایل</span>
              <b dir="ltr">{me?.phone ? faDigits(maskPhone(me.phone)) : '—'}</b>
            </div>
          </div>

          <div className="pf-account-actions">
            <button type="button" className="lp-btn lp-btn--outline" onClick={openNameSheet}>
              ویرایش نام
            </button>
            {signed ? (
              <button type="button" className="lp-btn lp-btn--danger" onClick={() => setSheet('exit')}>
                خروج از حساب
              </button>
            ) : (
              <Link href="/login?next=/profile" className="lp-btn lp-btn--red">
                ثبت‌نام با شمارهٔ موبایل
              </Link>
            )}
          </div>
        </section>
      </div>

      {toast && <div className="pf-toast">{toast} ✓</div>}

      {/* ---------------- name sheet ---------------- */}
      {sheet === 'name' && (
        <div className="sheet-backdrop" role="dialog" aria-modal="true" onClick={() => setSheet(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-grip" />
            <h2>نامت را بنویس</h2>
            <p>همین نام در تالار قهرمانان و اتاق خانوادگی دیده می‌شود.</p>
            <label className="pf-edit">
              <span>نام</span>
              <input
                ref={nameRef}
                className="nick-input"
                value={firstName}
                maxLength={20}
                onChange={e => setFirstName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && saveName()}
              />
            </label>
            <button type="button" className="lp-btn lp-btn--red lp-btn--full" onClick={saveName}>ذخیره</button>
            <button type="button" className="lp-btn lp-btn--ghost lp-btn--full" onClick={() => setSheet(null)}>انصراف</button>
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
            <button type="button" className="lp-btn lp-btn--red lp-btn--full" onClick={exit}>
              خروج از حساب
            </button>
            <button type="button" className="lp-btn lp-btn--ghost lp-btn--full" onClick={() => setSheet(null)}>بمانم</button>
          </div>
        </div>
      )}

      <TabBar active="profile" />
    </main>
  )
}
