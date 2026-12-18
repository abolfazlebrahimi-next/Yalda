'use client'
// app/family/page.jsx — رقابت خانوادگی: session manager (create / re-enter / delete) + join by code
import { Suspense, useCallback, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getSocket, useSession } from '@/lib/socket'
import { NicknameGuard } from '@/components/ui'
import { SwordsIcon } from '@/components/art'
import { getIdentity, isSignedIn } from '@/lib/identity'
import { getRoomInfo } from '@/lib/api'
import { listSessions, rememberSession, forgetSession } from '@/lib/family-sessions'
import { normalizeFaCode, faDigits } from '@/lib/fa'
import { LightHead, TabBar } from '@/components/light'
import DemoFamily from '@/components/demo-family'

export default function FamilyPage() {
  return (
    <Suspense fallback={<main className="lt page"><LightHead chip={null} /><p className="subtitle center-text mt-20">در حال بارگذاری…</p></main>}>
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
  const [joinOpen, setJoinOpen] = useState(false) // the code field only opens on demand
  const [demoRoom, setDemoRoom] = useState(false) // opens only when the player asks for it
  const [demoPlaying, setDemoPlaying] = useState(false)
  // — نشست‌ها: every family session of this device, newest activity first —
  const [sessions, setSessions] = useState([])
  const [sessionStatus, setSessionStatus] = useState({}) // { [code]: { open, started, exists, participants } }
  const [confirmDelete, setConfirmDelete] = useState(null) // code of the session awaiting delete-confirmation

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
    setSessions(listSessions())
  }, [router])

  // live status for every remembered session (open lobby / started / closed)
  const refreshStatuses = useCallback((list) => {
    for (const s of list) {
      getRoomInfo(s.code)
        .then(r => setSessionStatus(prev => ({
          ...prev,
          [s.code]: { exists: !!r.exists, open: !!r.open, started: !!r.exists && !r.open, participants: r.participants || 0 },
        })))
        .catch(() => setSessionStatus(prev => ({ ...prev, [s.code]: { exists: false, open: false, started: false, participants: 0 } })))
    }
  }, [])

  useEffect(() => { refreshStatuses(sessions) }, [sessions, refreshStatuses])

  // invite link support: /family?code=XXXXXX -> preview the room
  useEffect(() => {
    const c = normalizeFaCode(params.get('code') || '')
    if (!c) return
    setCode(c)
    getRoomInfo(c)
      .then(r => {
        if (r.ok) setInfo(r)
        else setError('الان نمی‌توانیم این کد را بررسی کنیم؛ چند لحظه بعد دوباره امتحان کن.')
      })
      .catch(() => setError('الان نمی‌توانیم این کد را بررسی کنیم؛ چند لحظه بعد دوباره امتحان کن.'))
  }, [params])


  const createRoom = () => {
    if (!connected) { setError(''); setDemoRoom(true); return }
    setBusy(true); setError('')
    emit('room:create', null, (ack) => {
      setBusy(false)
      if (ack?.ok) {
        rememberSession(ack.code, 'host') // this device now owns a second… third… session entry
        setSessions(listSessions())
        router.push(`/family/${ack.code}`)
      }
      else setError(ack?.message || 'ساخت اتاق ممکن نشد.')
    })
  }

  const joinRoom = (raw) => {
    const c = normalizeFaCode(raw ?? code)
    if (c.length !== 6) { setError('کد اتاق ۶ نویسه است؛ آن را کامل وارد کن.'); return }
    if (!connected) {
      setError('برای پیوستن به اتاق باید به بازی وصل باشیم؛ چند لحظه بعد دوباره امتحان کن.')
      return
    }
    setBusy(true); setError('')
    emit('room:join', { code: c }, (ack) => {
      setBusy(false)
      if (ack?.ok) {
        rememberSession(c, 'guest')
        setSessions(listSessions())
        router.push(`/family/${c}`)
      }
      else setError(ack?.message || 'پیوستن ممکن نشد.')
    })
  }

  // re-enter a remembered session (works while the room is still open)
  const enterSession = (c) => router.push(`/family/${c}`)

  // delete a session from the list; if we are still inside that room, leave it first
  const deleteSession = (c) => {
    if (resume.roomCode === c) emit('room:leave', null, () => {})
    setConfirmDelete(null)
    forgetSession(c)
    setSessions(listSessions())
  }

  if (replaced) {
    return (
      <main className="lt page">
        <LightHead chip={null} />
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
        <LightHead chip={null} />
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
    <main className={`lt page ${demoPlaying ? 'is-playing' : ''}`}>
      <LightHead chip={demo ? 'اتاق تمرینی' : null} />

      {demoRoom ? (
        <DemoFamily
          nickname={nickname}
          onPhase={(ph) => setDemoPlaying(ph === 'playing')}
          onExit={() => { setDemoRoom(false); setDemoPlaying(false) }}
        />
      ) : (<>
      {/* دو انتخاب روشن، اول از همه: ساختن اتاق یا وارد شدن با کد دعوت — هیچ‌کدام خودکار نیست */}
      <div className="fam-choices">
        <button
          className="fam-choice fam-choice--create"
          onClick={createRoom}
          disabled={busy || !connected}
          aria-label="ساخت اتاق خانوادگی"
        >
          <img src="/art/card-create.webp?v=1" alt="ساخت اتاق" width={760} height={828} loading="eager" />
        </button>
        <button
          className={`fam-choice fam-choice--join ${joinOpen ? 'is-open' : ''}`}
          onClick={() => { setJoinOpen(v => !v); setError('') }}
          aria-label="ورود با کد دعوت"
        >
          <img src="/art/card-join.webp?v=1" alt="ورود با کد دعوت" width={760} height={828} loading="eager" />
        </button>
      </div>

      {/* هر چیز دیگری زیر این دو کارت می‌نشیند، نه بالای آن‌ها */}
      {/* جعبهٔ خالی: جای لینک دعوت در استوری اینستاگرام */}
      <div className="fam-story" aria-hidden="true">
        <span className="fam-story-hint">محل لینک شما در استوری</span>
      </div>

      {joinOpen && (
        <div className="fam-join fade-up">
          <input
            className="fam-join-input"
            placeholder="کد ۶ نویسه‌ای"
            dir="ltr"
            maxLength={6}
            autoFocus
            value={code}
            onChange={e => setCode(normalizeFaCode(e.target.value).slice(0, 6))}
            onKeyDown={e => e.key === 'Enter' && joinRoom()}
          />
          <button className="fam-join-go" onClick={() => joinRoom()} disabled={busy || !connected}>
            {busy ? '…' : 'ورود'}
          </button>
        </div>
      )}

      {info && info.exists && (
        <div className="fam-invite fade-up">
          <span className="fam-invite-code">{code}</span>
          <span className="fam-invite-note">
            {info.open ? `${faDigits(info.participants)} نفر · هنوز شروع نشده` : 'بازی آغاز شده'}
          </span>
          <button className="fam-invite-go" onClick={() => joinRoom(code)} disabled={busy || !info.open}>
            پیوستن
          </button>
        </div>
      )}

      {resume.roomCode && (
        <button className="fam-resume-line" onClick={() => router.push(`/family/${resume.roomCode}`)}>
          بازگشت به اتاق {normalizeFaCode(resume.roomCode)}
        </button>
      )}

      {/* — اتاق‌های قبلی این دستگاه: ورود دوباره یا پاک کردن — */}
      {sessions.length > 0 && (
        <section className="fam-sessions fade-up">
          <div className="fam-sessions-head">
            <SwordsIcon size={19} />
            <b>اتاق‌های قبلی</b>
            <span>{faDigits(sessions.length)}</span>
          </div>
          <div className="fam-session-list">
            {sessions.map(s => {
              const st = sessionStatus[s.code]
              const gone = st && !st.exists
              const started = Boolean(st?.started)
              return (
                <div className="fam-session" key={s.code}>
                  <div className="fam-session-top">
                    <span className="fam-session-code" dir="ltr">{s.code}</span>
                    <span className={`fam-session-status ${st ? (st.open ? 'ok' : started ? 'play' : 'off') : 'wait'}`}>
                      {st
                        ? (st.open ? `باز · ${faDigits(st.participants)} نفر`
                          : started ? 'در جریان'
                          : 'بسته')
                        : '…'}
                    </span>
                  </div>
                  <div className="fam-session-actions">
                    <button className="fam-session-enter" onClick={() => enterSession(s.code)} disabled={busy || gone}>
                      ورود
                    </button>
                    {confirmDelete === s.code ? (
                      <span className="fam-session-confirm">
                        <button className="fam-session-yes" onClick={() => deleteSession(s.code)}>حذف</button>
                        <button className="fam-session-no" onClick={() => setConfirmDelete(null)}>نه</button>
                      </span>
                    ) : (
                      <button className="fam-session-del" onClick={() => setConfirmDelete(s.code)} aria-label={`حذف اتاق ${s.code}`} title="حذف">
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M10 11v6M14 11v6" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {error && <p className="error-text">{error}</p>}

      {demo && (
        <p className="fam-demo-note">به بازی وصل نیستیم؛ اتاق تمرینی فقط روی همین دستگاه اجرا می‌شود.</p>
      )}

      </>)}
    
      <TabBar active="family" />
    </main>
  )
}
