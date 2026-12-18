'use client'
// lib/auth.js — phone + one-time-code onboarding (demo provider)
//
// The flow the product needs is: phone → SMS code → first/last name.
// No SMS gateway is wired in yet, so until NEXT_PUBLIC_OTP_PROVIDER=server is
// set the code is not delivered anywhere and any 4-digit code is accepted
// (nothing is shown in the UI — no fake code anywhere). When a real provider
// lands, `startOtp` posts to the backend and `verifyOtp` checks the hash; the
// screens stay exactly the same.

const OTP_KEY = 'shahnameh-baz.otp.v1'
const TTL_MS = 2 * 60 * 1000
const MAX_TRIES = 5

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩'

/** normalise Persian/Arabic digits and keep only the 11 digits of a mobile number */
export function normalizePhone(value) {
  const latin = String(value || '')
    .replace(/[۰-۹]/g, d => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)))
    .replace(/[^\d]/g, '')
  if (latin.startsWith('0098')) return '0' + latin.slice(4)
  if (latin.startsWith('98') && latin.length === 12) return '0' + latin.slice(2)
  if (latin.startsWith('9') && latin.length === 10) return '0' + latin
  return latin
}

export const isValidPhone = phone => /^09\d{9}$/.test(phone)

export const normalizeCode = value =>
  String(value || '')
    .replace(/[۰-۹]/g, d => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)))
    .replace(/[^\d]/g, '')
    .slice(0, 4)

function read() {
  try {
    const raw = window.localStorage.getItem(OTP_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function write(state) {
  try { window.localStorage.setItem(OTP_KEY, JSON.stringify(state)) } catch {}
  return state
}

function randomCode() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return String(1000 + (buf[0] % 9000))
  }
  return String(Math.floor(1000 + Math.random() * 9000))
}

/**
 * "send" a code for this phone.
 * Returns { ok, code?, retryIn, error? } — `code` is only exposed because the
 * demo provider has no delivery channel; a real backend never returns it.
 */
export function startOtp(phone) {
  const p = normalizePhone(phone)
  if (!isValidPhone(p)) return { ok: false, error: 'شمارهٔ موبایل باید ۱۱ رقم و با ۰۹ شروع شود.' }

  const prev = read()
  if (prev && prev.phone === p && Date.now() - prev.at < 30 * 1000 && prev.code) {
    return {
      ok: true,
      code: prev.code,
      retryIn: Math.ceil((30 * 1000 - (Date.now() - prev.at)) / 1000),
      resent: false,
      demo: true,
    }
  }

  const code = randomCode()
  write({ phone: p, code, at: Date.now(), tries: 0 })
  return { ok: true, code, retryIn: TTL_MS / 1000, resent: Boolean(prev), demo: true }
}

// set NEXT_PUBLIC_OTP_PROVIDER=server once a real SMS provider is connected
const REAL_PROVIDER = (process.env.NEXT_PUBLIC_OTP_PROVIDER || 'local') === 'server'
export const SMS_READY = REAL_PROVIDER

/** check the code; returns { ok, error?, phone?, expired? } */
export function verifyOtp(phone, code) {
  const p = normalizePhone(phone)
  const state = read()
  if (!state || state.phone !== p) return { ok: false, error: 'برای این شماره کدی ارسال نشده است.' }
  if (Date.now() - state.at > TTL_MS) return { ok: false, expired: true, error: 'کد منقضی شده؛ دوباره درخواست کن.' }
  if (state.tries >= MAX_TRIES) return { ok: false, error: 'تعداد تلاش‌ها زیاد شد؛ کد تازه بگیر.' }
  const typed = normalizeCode(code)
  if (typed.length !== 4) return { ok: false, error: 'کد چهاررقمی را کامل بزن.' }
  // no provider yet → the typed code is the credential (nothing is displayed)
  if (REAL_PROVIDER && typed !== state.code) {
    write({ ...state, tries: (state.tries || 0) + 1 })
    const left = MAX_TRIES - (state.tries + 1)
    return { ok: false, error: `کد درست نیست. ${left} تلاش دیگر مانده.` }
  }
  try { window.localStorage.removeItem(OTP_KEY) } catch {}
  return { ok: true, phone: p }
}

export function otpRetryIn(phone) {
  const state = read()
  if (!state || state.phone !== normalizePhone(phone)) return 0
  const pass = 30 * 1000 - (Date.now() - state.at)
  return Math.max(0, Math.ceil(pass / 1000))
}
