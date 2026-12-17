'use client'
// app/login/page.jsx — سه‌گام ورود: شمارهٔ موبایل → کد پیامکی → نام و نام خانوادگی
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { normalizePhone, isValidPhone, startOtp, verifyOtp, normalizeCode, otpRetryIn } from '@/lib/auth'
import { getIdentity, saveProfile, isSignedIn, fullName } from '@/lib/identity'
import { PRESET_AVATARS, resolveAvatar } from '@/lib/avatars'
import { Avatar } from '@/components/light'
import { faDigits } from '@/lib/fa'

const STEPS = ['شماره', 'کد تأیید', 'نام و نام خانوادگی']

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [demoCode, setDemoCode] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [avatarId, setAvatarId] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [retryIn, setRetryIn] = useState(0)
  const [me, setMe] = useState(null)
  const [next, setNext] = useState('/profile')

  const phoneRef = useRef(null)
  const codeRef = useRef(null)
  const firstRef = useRef(null)

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('next')
      if (q && q.startsWith('/')) setNext(q)
    } catch {}
    const id = getIdentity()
    setMe(id)
    setPhone(id.phone || '')
    setFirstName(id.firstName || '')
    setLastName(id.lastName || '')
    setAvatarId(id.avatar || '')
  }, [])

  // resend countdown
  useEffect(() => {
    if (retryIn <= 0) return
    const t = setTimeout(() => setRetryIn(v => v - 1), 1000)
    return () => clearTimeout(t)
  }, [retryIn])

  useEffect(() => {
    if (step === 0) setTimeout(() => phoneRef.current?.focus(), 260)
    if (step === 1) setTimeout(() => codeRef.current?.focus(), 280)
    if (step === 2) setTimeout(() => firstRef.current?.focus(), 280)
  }, [step])

  const sendCode = () => {
    setError('')
    const p = normalizePhone(phone)
    if (!isValidPhone(p)) {
      setError('شماره را کامل بنویس؛ ۱۱ رقم و شروع با ۰۹.')
      return
    }
    setBusy(true)
    const res = startOtp(p)
    setBusy(false)
    if (!res.ok) { setError(res.error); return }
    setPhone(p)
    setDemoCode(res.code)
    setRetryIn(otpRetryIn(p) || 20)
    setCode('')
    setStep(1)
  }

  const confirmCode = () => {
    setError('')
    const res = verifyOtp(phone, code)
    if (!res.ok) { setError(res.error); return }
    setStep(2)
  }

  const finish = () => {
    setError('')
    if (firstName.trim().length < 2) { setError('نام را کامل بنویس.'); return }
    if (lastName.trim().length < 2) { setError('نام خانوادگی را کامل بنویس.'); return }
    const preset = resolveAvatar(avatarId, me?.playerId)
    saveProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nickname: firstName.trim(),
      phone: normalizePhone(phone),
      avatar: preset.id,
      signedOutAt: 0,
    })
    setBusy(true)
    router.push(next)
  }

  const signedIn = Boolean(me && isSignedIn(me))
  const activeAvatar = resolveAvatar(avatarId, me?.playerId)

  return (
    <main className="auth">
      <header className="auth-top">
        <Link href="/" className="auth-back" aria-label="بازگشت">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </Link>
        <div className="auth-dots">
          {STEPS.map((s, i) => (
            <span key={s} className={`auth-dot ${i <= step ? 'is-on' : ''}`} />
          ))}
        </div>
        <span className="auth-step">مرحله {faDigits(step + 1)} از ۳</span>
      </header>

      <div className="auth-art">
        <span className="auth-art-glow" style={{ background: activeAvatar.bg }} />
        <img src={activeAvatar.src} alt="" />
      </div>

      {signedIn && step === 0 && (
        <div className="auth-signed">
          <Avatar avatar={activeAvatar} size={40} />
          <div>
            <b>{fullName(me) || me.nickname}</b>
            <span>حساب تو روی این دستگاه فعال است</span>
          </div>
          <Link className="lp-btn lp-btn--red" href="/profile">پروفایل</Link>
        </div>
      )}

      {step === 0 && (
        <>
          <h1 className="auth-title">ورود با شمارهٔ موبایل</h1>
          <p className="auth-sub">شماره‌ات را بنویس؛ یک کد پنج‌رقمی برایت می‌فرستیم. بدون رمز عبور، بدون ایمیل.</p>

          <label className="auth-field">
            <span>شمارهٔ موبایل</span>
            <div className={`auth-input ${error ? 'is-error' : ''}`}>
              <input
                ref={phoneRef}
                dir="ltr"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                value={phone}
                onChange={e => setPhone(normalizePhone(e.target.value).slice(0, 11))}
                onKeyDown={e => { if (e.key === 'Enter') sendCode() }}
              />
              <i>+۹۸</i>
            </div>
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button className="lp-btn lp-btn--red lp-btn--full auth-cta" onClick={sendCode} disabled={busy}>
            {busy ? 'در حال ارسال…' : 'ارسال کد تأیید'}
          </button>
          <p className="auth-note">با ورود، قوانین بازی و رتبه‌بندی را می‌پذیری.</p>
        </>
      )}

      {step === 1 && (
        <>
          <h1 className="auth-title">کد پیامک‌شده را بزن</h1>
          <p className="auth-sub">
            کد پنج‌رقمی به شمارهٔ <b dir="ltr">{faDigits(phone)}</b> فرستاده شد.
          </p>

          <div className="auth-demo">
            <span>کد این نسخهٔ نمایشی</span>
            <b dir="ltr">{faDigits(demoCode)}</b>
            <i>در نسخهٔ نهایی این کد از طریق پیامک می‌آید</i>
          </div>

          <label className="auth-field">
            <span>کد تأیید</span>
            <div className={`auth-input auth-input--code ${error ? 'is-error' : ''}`}>
              <input
                ref={codeRef}
                dir="ltr"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="— — — — —"
                value={code}
                onChange={e => setCode(normalizeCode(e.target.value))}
                onKeyDown={e => { if (e.key === 'Enter') confirmCode() }}
              />
            </div>
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button className="lp-btn lp-btn--red lp-btn--full auth-cta" onClick={confirmCode}>
            تأیید و ادامه
          </button>

          <div className="auth-row">
            <button
              className="lp-btn lp-btn--ghost"
              onClick={() => { setStep(0); setError('') }}
            >
              تغییر شماره
            </button>
            <button
              className="lp-btn lp-btn--outline"
              disabled={retryIn > 0}
              onClick={() => {
                const res = startOtp(phone)
                if (res.ok) { setDemoCode(res.code); setRetryIn(20); setCode(''); setError('') }
              }}
            >
              {retryIn > 0 ? `ارسال دوباره در ${faDigits(retryIn)}` : 'ارسال دوباره'}
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h1 className="auth-title">خوش آمدی، پهلوان</h1>
          <p className="auth-sub">نامت را بنویس تا در تالار قهرمانان با همین نام دیده شوی.</p>

          <div className="auth-names">
            <label className="auth-field">
              <span>نام</span>
              <div className={`auth-input ${error ? 'is-error' : ''}`}>
                <input
                  ref={firstRef}
                  placeholder="مثلاً رستم"
                  value={firstName}
                  maxLength={20}
                  onChange={e => setFirstName(e.target.value)}
                />
              </div>
            </label>
            <label className="auth-field">
              <span>نام خانوادگی</span>
              <div className="auth-input">
                <input
                  placeholder="مثلاً دستان"
                  value={lastName}
                  maxLength={20}
                  onChange={e => setLastName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') finish() }}
                />
              </div>
            </label>
          </div>

          <div className="auth-picker">
            <span className="auth-picker-label">یک چهره انتخاب کن</span>
            <div className="auth-picker-row">
              {PRESET_AVATARS.map(a => (
                <button
                  key={a.id}
                  className={`auth-pick ${activeAvatar.id === a.id ? 'is-on' : ''}`}
                  onClick={() => setAvatarId(a.id)}
                  aria-label={a.name}
                >
                  <Avatar avatar={a} size={44} />
                </button>
              ))}
            </div>
            <span className="auth-picker-name">{activeAvatar.name} · {activeAvatar.motto}</span>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button className="lp-btn lp-btn--red lp-btn--full auth-cta" onClick={finish} disabled={busy}>
            {busy ? 'در حال ساخت پروفایل…' : 'ورود به میدان'}
          </button>
        </>
      )}
    </main>
  )
}
