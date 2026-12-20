'use client'
// app/login/page.jsx — سه‌گام ورود: شمارهٔ موبایل → کد چهاررقمی → نام
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { normalizePhone, isValidPhone, startOtp, verifyOtp, normalizeCode, otpRetryIn, SMS_READY } from '@/lib/auth'
import { getIdentity, saveProfile, isSignedIn, fullName, adoptExistingAccount } from '@/lib/identity'
import { PRESET_AVATARS, resolveAvatar } from '@/lib/avatars'
import { Avatar } from '@/components/light'
import { faDigits } from '@/lib/fa'

const STEPS = ['شماره', 'کد تأیید', 'نام']
const CODE_LEN = 4

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [phone, setPhone] = useState('')
  const [digits, setDigits] = useState(['', '', '', ''])
  const code = digits.join('')
  const [firstName, setFirstName] = useState('')
  const [avatarId, setAvatarId] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [retryIn, setRetryIn] = useState(0)
  const [me, setMe] = useState(null)
  const [next, setNext] = useState('/profile')
  const [showLukoWelcome, setShowLukoWelcome] = useState(false)

  const phoneRef = useRef(null)
  const codeRefs = useRef([])
  const firstRef = useRef(null)

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('next')
      if (q && q.startsWith('/')) setNext(q)
    } catch {}
    const id = getIdentity()
    setMe(id)
    setPhone(id.phone || '')
    setFirstName(id.firstName || id.nickname || '')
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
    if (step === 1) setTimeout(() => codeRefs.current[0]?.focus(), 280)
    if (step === 2) setTimeout(() => firstRef.current?.focus(), 280)
  }, [step])

  /* one box per digit: type, auto-advance, paste the whole code, backspace walks back */
  const focusBox = i => codeRefs.current[i]?.focus()

  const writeDigits = (i, raw) => {
    const clean = normalizeCode(raw)
    const next = [...digits]
    if (!clean) {
      next[i] = ''
      setDigits(next)
      return
    }
    if (clean.length > 1) {
      for (let k = 0; k < clean.length && i + k < CODE_LEN; k++) next[i + k] = clean[k]
      setDigits(next)
      focusBox(Math.min(CODE_LEN - 1, i + clean.length))
      return
    }
    next[i] = clean
    setDigits(next)
    if (i < CODE_LEN - 1) focusBox(i + 1)
  }

  const boxKeys = (i, e) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      const next = [...digits]
      if (next[i]) next[i] = ''
      else if (i > 0) { next[i - 1] = ''; focusBox(i - 1) }
      setDigits(next)
      return
    }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); focusBox(i - 1) }
    if (e.key === 'ArrowRight' && i < CODE_LEN - 1) { e.preventDefault(); focusBox(i + 1) }
    if (e.key === 'Enter') confirmCode()
  }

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
    setRetryIn(otpRetryIn(p) || 20)
    setDigits(['', '', '', ''])
    setStep(1)
  }

  const confirmCode = async () => {
    setError('')
    const res = verifyOtp(phone, code)
    if (!res.ok) { setError(res.error); return }
    setBusy(true)
    const p = normalizePhone(phone)
    // 1) this device already signed in with this number → straight in, no name step
    if (me && me.phone === p && (me.firstName || me.nickname)) {
      const id = await saveProfile({ phone: p, firstName: me.firstName || me.nickname, nickname: me.nickname || me.firstName, signedOutAt: 0 })
      setBusy(false)
      setMe(id)
      setShowLukoWelcome(true)
      return
    }
    // 2) the number already owns an account on the server → adopt its name
    let adopted = null
    try { adopted = await adoptExistingAccount(p) } catch { adopted = null }
    setBusy(false)
    if (adopted) { setMe(adopted); setShowLukoWelcome(true); return }
    // 3) a genuinely new player: only now do we ask for a name
    setStep(2)
  }

  const finish = async () => {
    setError('')
    if (firstName.trim().length < 2) { setError('نام را کامل بنویس.'); return }
    const preset = resolveAvatar(avatarId, me?.playerId)
    setBusy(true)
    const id = await saveProfile({
      firstName: firstName.trim(),
      lastName: '',
      nickname: firstName.trim(),
      phone: normalizePhone(phone),
      avatar: preset.id,
      signedOutAt: 0,
    })
    setMe(id)
    setBusy(false)
    setShowLukoWelcome(true)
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
        <span className="auth-side">
          <img className="lm-logo lm-logo--sm" src="/art/logo.webp" alt="هفت‌خوان یلدا" width={52} height={28} />
          <span className="auth-step">مرحله {faDigits(step + 1)} از ۳</span>
        </span>
      </header>

      <div className="auth-art" aria-hidden="true">
        {['1', '2', '3'].map((n, i) => (
          <span
            key={n}
            className={`auth-art-face ${i === 1 ? 'is-mid' : ''}`}
            style={{ '--t': `${i * 90}ms` }}
          >
            <img src={`/art/login-${n}.webp`} alt="" width="540" height="720" />
          </span>
        ))}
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
          <p className="auth-sub">
            {SMS_READY
              ? 'شماره‌ات را بنویس؛ یک کد چهاررقمی برایت می‌فرستیم. بدون رمز عبور، بدون ایمیل.'
              : 'شماره‌ات را بنویس و با یک کد چهاررقمی وارد شو. بدون رمز عبور، بدون ایمیل.'}
          </p>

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
            {busy ? 'در حال ارسال…' : (SMS_READY ? 'ارسال کد تأیید' : 'ادامه')}
          </button>
          <p className="auth-note">با ورود، قوانین بازی و رتبه‌بندی را می‌پذیری.</p>
        </>
      )}

      {step === 1 && (
        <>
          <h1 className="auth-title">کد پیامک‌شده را بزن</h1>
          <p className="auth-sub">
            {SMS_READY
              ? <>کد چهاررقمی به شمارهٔ <b dir="ltr">{faDigits(phone)}</b> فرستاده شد.</>
              : <>کد چهاررقمی برای شمارهٔ <b dir="ltr">{faDigits(phone)}</b> را بزن.</>}
          </p>

          <div className="auth-field">
            <span>کد تأیید</span>
            <div className={`code-boxes ${error ? 'is-error' : ''}`} dir="ltr">
              {Array.from({ length: CODE_LEN }).map((_, i) => (
                <input
                  key={i}
                  ref={el => { codeRefs.current[i] = el }}
                  className="code-box"
                  dir="ltr"
                  inputMode="numeric"
                  autoComplete={i === 0 ? 'one-time-code' : 'off'}
                  aria-label={`رقم ${faDigits(i + 1)}`}
                  value={digits[i]}
                  onChange={e => writeDigits(i, e.target.value)}
                  onKeyDown={e => boxKeys(i, e)}
                  onFocus={e => e.target.select()}
                />
              ))}
            </div>
          </div>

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
                if (res.ok) { setRetryIn(20); setDigits(['', '', '', '']); setError('') }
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

          <label className="auth-field">
            <span>نام</span>
            <div className={`auth-input ${error ? 'is-error' : ''}`}>
              <input
                ref={firstRef}
                placeholder="مثلاً رستم"
                value={firstName}
                maxLength={20}
                onChange={e => setFirstName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') finish() }}
              />
            </div>
          </label>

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

      {showLukoWelcome && (
        <div className="luko-welcome-backdrop" role="presentation">
          <section className="luko-welcome" role="dialog" aria-modal="true" aria-labelledby="luko-welcome-title">
            <img className="luko-welcome-logo" src="/art/logo.webp" alt="لوگوی هفت‌خوان یلدا" />
            <p className="luko-welcome-kicker">به هفت‌خوان یلدا خوش آمدی</p>
            <h2 id="luko-welcome-title">با لوکو آشنا شو</h2>
            <p>لوکو یادگیری رو به تجربه‌ای تبدیل می‌کنه که کودک دوست داره ادامه‌اش بده؛ با بازی مفاهیم رو تمرین می‌کنه، مهارت‌هاش رو به کار می‌گیره و شما می‌تونید روند یادگیری و پیشرفتش رو دنبال کنید.</p>
            <a className="luko-welcome-link" href="https://luko.ir/" target="_blank" rel="noopener noreferrer">
              آشنایی با لوکو
            </a>
            <button className="luko-welcome-continue" type="button" onClick={() => router.push(next)}>
              ادامه به بازی
            </button>
          </section>
        </div>
      )}
    </main>
  )
}
