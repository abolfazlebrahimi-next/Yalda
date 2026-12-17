'use client'
// app/family/page.jsx — رقابت خانوادگی: create a room or join with a 6-char code
import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { getSocket, useSession } from '@/lib/socket'
import { NicknameGuard } from '@/components/ui'
import { Lantern, DivanBook, SwordsIcon } from '@/components/art'
import { getIdentity, isSignedIn } from '@/lib/identity'
import { getRoomInfo } from '@/lib/api'
import { normalizeFaCode } from '@/lib/fa'
import { LightHead, TabBar } from '@/components/light'
import DemoFamily from '@/components/demo-family'

export default function FamilyPage() {
  return (
    <Suspense fallback={<main className="lt page"><LightHead chip="رقابت خانوادگی" /><p className="subtitle center-text mt-20">در حال بارگذاری…</p></main>}>
      <FamilyPageInner />
    </Suspense>
  )
}

function FamilyPageInner() {
  const router = useRouter()
  const params = useSearchParams()
  const { emit, connected, resume, replaced } = useSession()
  const [nickname, setNickname] = useState(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [info, setInfo] = useState(null) // room preview from ?code=
  const [demo, setDemo] = useState(false)

  // the family room needs the realtime server; without it we run a local demo room
  useEffect(() => {
    if (connected) { setDemo(false); return }
    const t = setTimeout(() => setDemo(true), 2200)
    return () => clearTimeout(t)
  }, [connected])

  useEffect(() => {
    const id = getIdentity()
    if (!isSignedIn(id)) { router.replace('/login?next=/family'); return }
    if (id.nickname) setNickname(id.nickname)
  }, [router])

  // invite link support: /family?code=XXXXXX -> preview the room
  useEffect(() => {
    const c = normalizeFaCode(params.get('code') || '')
    if (!c) return
    setCode(c)
    getRoomInfo(c).then(r => { if (r.ok) setInfo(r) }).catch(() => {})
  }, [params])

  useEffect(() => {
    // if already in a room (refresh), jump straight into it
    if (resume.roomCode) router.replace(`/family/${resume.roomCode}`)
  }, [resume.roomCode])

  const createRoom = () => {
    setBusy(true); setError('')
    emit('room:create', null, (ack) => {
      setBusy(false)
      if (ack?.ok) router.push(`/family/${ack.code}`)
      else setError(ack?.message || 'ساخت اتاق ممکن نشد.')
    })
  }

  const joinRoom = (raw) => {
    const c = normalizeFaCode(raw ?? code)
    if (c.length !== 6) { setError('کد اتاق ۶ نویسه است؛ آن را کامل وارد کن.'); return }
    setBusy(true); setError('')
    emit('room:join', { code: c }, (ack) => {
      setBusy(false)
      if (ack?.ok) router.push(`/family/${c}`)
      else setError(ack?.message || 'پیوستن ممکن نشد.')
    })
  }

  if (replaced) {
    return (
      <main className="lt page">
        <LightHead chip="رقابت خانوادگی" />
        <div className="card ornate center-text mt-20">
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>از دستگاه یا تب دیگری وارد شده‌ای</h2>
          <p className="subtitle">هر قهرمان فقط در یک میدان می‌تواند باشد.</p>
        </div>
      </main>
    )
  }

  if (!nickname) {
    return (
      <main className="lt page">
        <LightHead chip="رقابت خانوادگی" />
        <NicknameGuard
          title="رقابت خانوادگی یلدا"
          description="اول لقب قهرمانی‌ات را انتخاب کن تا در اتاق خانواده دیده شوی."
          onDone={(v) => setNickname(v)}
          confirmLabel="ادامه"
        />
      </main>
    )
  }

  return (
    <main className="lt page">
      <LightHead chip={demo ? 'اتاق نمایشی' : 'رقابت خانوادگی'} />

      {demo ? <DemoFamily nickname={nickname} /> : (<>
      <div className="row center" style={{ gap: 6, marginTop: 4 }}>
        <h1 className="h-display h-gold" style={{ fontSize: 24 }}>رقابت خانوادگی</h1>
      </div>
      <p className="subtitle">زیر چراغ یلدا، خانواده را به نبردِ دانایی دعوت کن. یک اتاق بساز یا با کد دعوت وارد شو.</p>

      {info && info.exists && (
        <div className="card ornate mt-16 fade-up">
          <p className="field-label center-text">دعوت‌نامه فعال</p>
          <p className="center-text" style={{ fontSize: 26, fontWeight: 900, letterSpacing: '0.25em', direction: 'ltr', color: 'var(--gold)' }}>{info.exists ? code : ''}</p>
          <p className="hint center-text">
            {info.open ? `${info.participants} نفر تا الان در اتاق هستند؛ هنوز بازی شروع نشده.` : 'بازی این اتاق آغاز شده و امکان ورود نیست.'}
          </p>
          <button className="btn btn-gold btn-block mt-12" onClick={() => joinRoom(code)} disabled={busy || !info.open}>
            پیوستن به اتاق خانواده
          </button>
        </div>
      )}

      <div className="card ornate mt-16">
        <div className="section-title"><SwordsIcon size={26} /> ساخت اتاق تازه</div>
        <p className="hint">یک کد دعوت ۶ حرفی ساخته می‌شود؛ لینک و کد را برای خانواده بفرست. تا ۱۰ نفر می‌توانند بازی کنند.</p>
        <button className="btn btn-gold btn-block mt-12" onClick={createRoom} disabled={busy || !connected}>
          {connected ? 'ساخت اتاق خانوادگی' : 'در حال اتصال…'}
        </button>
      </div>

      <div className="card ornate mt-16">
        <div className="section-title"><DivanBook size={26} /> پیوستن با کد دعوت</div>
        <input
          className="input center"
          placeholder="کد ۶ نویسه‌ای اتاق"
          dir="ltr"
          maxLength={6}
          value={code}
          onChange={e => setCode(normalizeFaCode(e.target.value).slice(0, 6))}
          onKeyDown={e => e.key === 'Enter' && joinRoom()}
        />
        <button className="btn btn-red btn-block mt-12" onClick={() => joinRoom()} disabled={busy || !connected}>
          پیوستن به اتاق
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}
      <Link href="/" className="small muted row center mt-16">بازگشت به خانه</Link>
      </>)}
    
      <TabBar active="family" />
    </main>
  )
}
