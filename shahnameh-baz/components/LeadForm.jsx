'use client'
// components/LeadForm.jsx — optional parent-oriented lead capture (phone + explicit consent)
// Child privacy: collects only a parent phone number, consent is separate & optional.
import { useState } from 'react'
import { submitLead } from '@/lib/api'

export default function LeadForm({ nickname }) {
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState({ loading: false, error: '', ok: false, message: '' })

  const submit = async () => {
    setState({ loading: true, error: '', ok: false, message: '' })
    try {
      const res = await submitLead({ phone, consent, nickname })
      if (res.ok) {
        setState({ loading: false, error: '', ok: true, message: res.message })
      } else {
        setState({ loading: false, error: res.error || 'ثبت نشد؛ دوباره تلاش کنید.', ok: false, message: '' })
      }
    } catch (e) {
      setState({ loading: false, error: e.message || 'ثبت نشد؛ دوباره تلاش کنید.', ok: false, message: '' })
    }
  }

  if (!open) {
    return (
      <button className="btn btn-ghost btn-block mt-12" onClick={() => setOpen(true)}>
        کارنامه قهرمانی و هدیه یلدایی خانواده‌ات رو دریافت کن!
      </button>
    )
  }

  return (
    <div className="card-soft mt-12 fade-up">
      <p className="field-label">کارنامه قهرمانی و هدیه یلدایی خانواده‌ات رو دریافت کن!</p>
      {state.ok ? (
        <p className="success-text">{state.message}</p>
      ) : (
        <>
          <input
            className="input"
            inputMode="tel"
            dir="ltr"
            style={{ textAlign: 'center' }}
            placeholder="۰۹۱۲ ـــ ـــ ـــ"
            maxLength={14}
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
          <label className="consent-row">
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} />
            <span>اجازه می‌دهم لوکو برای برنامه‌های آموزشی و اطلاع‌رسانی هدیه‌ها با من تماس بگیرد. (اختیاری و کاملاً جدا از بازی)</span>
          </label>
          {state.error && <p className="error-text">{state.error}</p>}
          <div className="row mt-12">
            <button className="btn btn-gold" style={{ flex: 1 }} onClick={submit} disabled={state.loading || !phone.trim()}>
              {state.loading ? 'در حال ثبت…' : 'ثبت شماره والد/مادر'}
            </button>
            <button className="btn btn-ghost" onClick={() => setOpen(false)}>بستن</button>
          </div>
          <p className="hint mt-8" style={{ fontSize: 11 }}>
            برای دریافت کارنامه فقط شماره والد لازم است؛ بازی بدون این مرحله هم کاملاً فعال است.
          </p>
        </>
      )}
    </div>
  )
}
