'use client'
// components/ServerStatus.jsx — one honest line about the connection to the
// game server: reachable? which version? database up? how many questions?
import { useEffect, useState } from 'react'
import { pingServer } from '@/lib/api'
import { faDigits, faNumber } from '@/lib/fa'

export default function ServerStatus() {
  const [state, setState] = useState({ phase: 'checking' })

  useEffect(() => {
    let alive = true
    const ping = () => pingServer().then(r => {
      if (alive) setState({ phase: r.ok ? 'up' : 'down', ...r })
    })
    ping()
    const timer = setInterval(ping, 20000)
    return () => { alive = false; clearInterval(timer) }
  }, [])

  const hint = (process.env.NEXT_PUBLIC_SERVER_HINT || '').replace(/^https?:\/\//, '')

  if (state.phase === 'checking') {
    return <div className="server-status"><span className="dot wait" /><span>در حال بررسی اتصال به سرور…</span></div>
  }
  if (state.phase === 'down') {
    return (
      <div className="server-status is-down">
        <span className="dot bad" />
        <span>سرور در دسترس نیست{hint ? <> — تلاش برای <b dir="ltr">{hint}</b></> : null}</span>
      </div>
    )
  }
  return (
    <div className="server-status is-up">
      <span className="dot ok" />
      <span>
        سرور وصل است · نسخهٔ <b dir="ltr">{state.version || '—'}</b>
        {' · '}پایگاه‌داده: <b>{state.db === 'up' ? 'متصل' : 'قطع'}</b>
        {' · '}{faNumber(state.questions ?? 0)} سؤال فعال
        {state.publicBaseUrl ? <> · <b dir="ltr">{String(state.publicBaseUrl).replace(/^https?:\/\//, '')}</b></> : null}
      </span>
    </div>
  )
}
