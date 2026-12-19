'use client'
// app/family/[code]/page.jsx — family room: lobby → synchronized family game → final ranking
import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import QRCode from 'qrcode'
import { getSocket, useSession } from '@/lib/socket'
import { CountdownRing, Confetti, NicknameGuard, OrnamentDivider } from '@/components/ui'
import { WatermelonSlice, Star8, Crown } from '@/components/art'
import ShareCard from '@/components/ShareCard'
import { siteUrl } from '@/lib/site'
import { getIdentity, isSignedIn } from '@/lib/identity'
import { faDigits, faNumber, normalizeFaCode, DIFFICULTY_LABELS, khanLabel } from '@/lib/fa'
import { LightHead, TabBar } from '@/components/light'

const LETTERS = ['الف', 'ب', 'ج', 'د']

export default function FamilyRoomPage() {
  const params = useParams()
  const router = useRouter()
  const code = normalizeFaCode(params?.code)
  const { emit, connected, resume, offsetRef, replaced } = useSession()
  const [nickname, setNickname] = useState(null)
  const [room, setRoom] = useState(null)
  const [error, setError] = useState('')
  const [joinState, setJoinState] = useState('waiting') // waiting | failed
  const joinedRef = useRef(false)
  const [retryTick, setRetryTick] = useState(0)
  const [qr, setQr] = useState(null)
  const [offline, setOffline] = useState(false) // demo-offline: no realtime server
  const [copied, setCopied] = useState('')
  const [toast, setToast] = useState(null)
  const [shareOpen, setShareOpen] = useState(false)
  const selectedRef = useRef(null)

  useEffect(() => {
    const id = getIdentity()
    if (id.nickname) setNickname(id.nickname)
  }, [])

  // join (or resume) the room — one attempt until answered; transient errors auto-retry
  useEffect(() => {
    if (!connected || !nickname || joinedRef.current) return
    joinedRef.current = true
    emit('room:join', { code }, (ack) => {
      joinedRef.current = false
      if (ack?.ok) { setError(''); return } // success — room:state broadcast takes it from here
      if (ack?.code === 'not_found' || ack?.code === 'started' || ack?.code === 'full') {
        setJoinState('failed')
        setError(ack?.message || '')
      } else {
        // transient (e.g. previous duel still winding down server-side) — retry shortly
        setError(ack?.message || 'در حال آماده‌سازی…')
        setTimeout(() => setRetryTick(t => t + 1), 3000)
      }
    })
  }, [connected, nickname, code, retryTick])

  useEffect(() => {
    const socket = getSocket()
    const onState = (r) => {
      if (!r || r.code !== code) return
      setRoom(r)
      selectedRef.current = r.myOption ?? null
      setError('')
      if (r.phase === 'reveal' && r.myPoints > 0) setToast({ id: Date.now(), text: `+${faNumber(r.myPoints)}` })
    }
    const onClosed = () => { setRoom(null); setError('اتاق بسته شد؛ میزبان بازی را ترک کرد.') }
    const onLeft = () => router.replace('/family')
    socket.on('room:state', onState)
    socket.on('room:closed', onClosed)
    socket.on('room:left', onLeft)
    return () => {
      socket.off('room:state', onState)
      socket.off('room:closed', onClosed)
      socket.off('room:left', onLeft)
    }
  }, [code, router])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1400)
    return () => clearTimeout(t)
  }, [toast])

  // QR for the invite link
  useEffect(() => {
    if (room?.status === 'lobby' && typeof window !== 'undefined') {
      const link = `${window.location.origin}/family?code=${room.code}`
      QRCode.toDataURL(link, { margin: 1, width: 220, color: { dark: '#45101D', light: '#FFF3DE' } })
        .then(setQr).catch(() => {})
    }
  }, [room?.status, room?.code])

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key); setTimeout(() => setCopied(''), 1800)
    } catch {}
  }

  const answer = (option) => {
    if (!room || room.phase !== 'question') return
    if (selectedRef.current !== null && selectedRef.current !== undefined) return
    selectedRef.current = option
    setRoom(r => (r ? { ...r, myOption: option } : r))
    emit('room:answer', { questionId: room.question.id, option }, () => {})
  }

  const startGame = () => emit('room:start', null, (ack) => { if (!ack?.ok) setError(ack?.message || '') })
  const restart = () => emit('room:restart', null, (ack) => { if (!ack?.ok) setError(ack?.message || '') })
  const leave = () => emit('room:leave', null, () => router.replace('/family'))

  if (replaced) {
    return (
      <main className="lt page">
        <LightHead chip="اتاق خانوادگی" />
        <div className="card ornate center-text mt-20">
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>از دستگاه یا تب دیگری وارد شده‌ای</h2>
        </div>
      </main>
    )
  }

  if (!nickname) {
    return (
      <main className="lt page">
        <LightHead chip="اتاق خانوادگی" />
        <NicknameGuard
          title={`اتاق خانوادگی ${code}`}
          description="لقب قهرمانی‌ات را بنویس تا در اتاق دیده شوی."
          confirmLabel="ورود به اتاق"
          onDone={(v) => setNickname(v)}
        />
      </main>
    )
  }

  if (joinState === 'failed') {
    return (
      <main className="lt page">
        <LightHead chip="اتاق خانوادگی" />
        <div className="card ornate center-text mt-20">
          <WatermelonSlice size={72} />
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>اتاق در دسترس نیست</h2>
          <p className="subtitle">{error || 'اتاقی با این کد پیدا نشد یا بازی آن آغاز شده است.'}</p>
          <Link className="btn btn-gold btn-block mt-12" href="/family">تلاش با کد دیگر</Link>
        </div>
      </main>
    )
  }

  if (!room) {
    return (
      <main className="lt page">
        <LightHead chip="اتاق خانوادگی" />
        <div className="matchmaking">
          <div className="art-frame"><img src="/art/hero-boy-book.webp" alt="" /></div>
          <p className="subtitle">در حال ورود به اتاق {code}…</p>
          {error && <p className="error-text">{error}</p>}
        </div>
      </main>
    )
  }

  const isHost = room.hostId === (room.me?.playerId)
  const connectedCount = room.participants.filter(p => p.connected).length
  const inviteLink = typeof window !== 'undefined' ? `${window.location.origin}/family?code=${room.code}` : ''

  const inPlay = room.status !== 'lobby' && room.status !== 'finished'
  return (
    <main className={`lt page ${inPlay ? 'is-playing' : ''} ${room.status === 'lobby' ? 'is-lobby' : ''}`}>
      <LightHead chip={null} />
      {toast && <div className="pts-toast" key={toast.id}>{toast.text}</div>}

      {room.status === 'lobby' && (
        <div className="fade-up room-lobby">
          <div className="room-lobby-head">
            <h1 className="room-lobby-title">اتاق خانوادگی</h1>
            <span className="room-lobby-pill">{faDigits(connectedCount)} / {faDigits(room.maxPlayers)}</span>
          </div>

          {/* یک کارت، یک کار: لمس کن تا لینک دعوت کپی شود */}
          <button className="room-invite" onClick={() => copy(inviteLink, 'link')} aria-label="کپی لینک دعوت">
            {qr && <img className="room-invite-qr" src={qr} alt="بارکد دعوت" />}
            <span className="room-invite-body">
              <span className="room-invite-code" dir="ltr">{room.code.split('').map((ch, i) => <i key={i}>{ch}</i>)}</span>
              <span className="room-invite-cap">{copied === 'link' ? 'لینک دعوت کپی شد' : 'برای دعوت، لمس کن'}</span>
            </span>
          </button>

          <div className="room-players">
            {room.participants.map(p => (
              <span key={p.playerId} className={`room-player ${p.connected ? '' : 'is-off'}`}>
                {p.isHost && <Crown size={15} />}
                {p.nickname}{p.playerId === room.me?.playerId ? ' (تو)' : ''}
              </span>
            ))}
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="room-lobby-actions">
            {isHost ? (
              <button className="room-cta" onClick={startGame} disabled={connectedCount < 2}>شروع بازی</button>
            ) : (
              <p className="room-wait">منتظر میزبان…</p>
            )}
            <button className="room-leave" onClick={leave}>ترک اتاق</button>
          </div>
        </div>
      )}

      {(room.status === 'active') && (
        <FamilyGame room={room} offsetRef={offsetRef} onAnswer={answer} />
      )}

      {room.status === 'finished' && (
        <FamilyResults room={room} isHost={isHost} onRestart={restart} onShare={() => setShareOpen(true)} />
      )}

      <ShareCard
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        payload={{
          mode: 'family',
          nickname: room.me?.nickname,
          score: room.me?.score,
          ranks: room.results || [],
          url: siteUrl(),
          avatar: getIdentity().avatar,
          playerId: room.me?.playerId,
        }}
      />
    
      <TabBar active="family" />
    </main>
  )
}

function FamilyGame({ room, offsetRef, onAnswer }) {
  const { phase, question, index, totalQuestions, phaseEndsAt, participants, me } = room
  const ranked = [...participants].sort((a, b) => b.score - a.score)
  return (
    <div className="fade-up">
      <div className="row center"><span className="round-chip">{khanLabel(index)} <i>از {faDigits(totalQuestions)}</i></span></div>

      <div className="row center mt-8 small muted">
        اتاق {room.code} — {faDigits(participants.length)} بازیکن
      </div>

      {phase === 'intro' && (
        <div className="intro-flash">
          نبرد خانوادگی شروع شد…
          <span className="big">با هم، اما هر کس به تنهایی!</span>
        </div>
      )}

      {phase === 'question' && question && (
        <div className="question-card">
          <div className="q-meta">
            <span className="q-chip">{question.category}</span>
            <div className="row" style={{ gap: 8 }}>
              <span className="q-chip">{DIFFICULTY_LABELS[question.difficulty] || ''}</span>
              <CountdownRing phaseEndsAt={phaseEndsAt} offsetRef={offsetRef} />
            </div>
          </div>
          <p className="q-text">{question.question}</p>
          <div className="options">
            {question.options.map((opt, i) => {
              const answered = me && participants.find(p => p.playerId === me.playerId)?.answered
              const selected = room.myOption === i
              return (
                <button
                  key={i}
                  className={`option ${selected ? 'selected' : ''}`}
                  onClick={() => onAnswer(i)}
                  disabled={(room.myOption !== null && room.myOption !== undefined)}
                >
                  <span className="letter">{LETTERS[i]}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                </button>
              )
            })}
          </div>
          {room.myOption !== null && room.myOption !== undefined && (
            <div className="status-banner ok mt-12">پاسخ تو ثبت شد؛ بقیه خانواده دارند فکر می‌کنند…</div>
          )}
        </div>
      )}

      {phase === 'reveal' && question && (
        <div className="question-card">
          <div className="q-meta">
            <span className="q-chip">{question.category}</span>
            <span className="q-chip">{DIFFICULTY_LABELS[question.difficulty] || ''}</span>
          </div>
          <p className="q-text">{question.question}</p>
          <div className="options">
            {question.options.map((opt, i) => (
              <button
                key={i}
                className={[
                  'option',
                  i === question.correctIndex ? 'correct' : '',
                  room.myOption === i && i !== question.correctIndex ? 'wrong' : '',
                  room.myOption !== i && i !== question.correctIndex ? 'dim' : '',
                ].join(' ')}
                disabled
              >
                <span className="letter">{LETTERS[i]}</span>
                <span style={{ flex: 1 }}>{opt}</span>
                {room.myOption === i && room.myPoints > 0 && <span className="pts-badge">+{faNumber(room.myPoints)}</span>}
              </button>
            ))}
          </div>
          <div className="explain-box"><b>راز میدان:</b> {question.explanation}</div>
        </div>
      )}

      <OrnamentDivider>امتیاز زنده خانواده</OrnamentDivider>
      <div className="live-board">
        {ranked.map((p, i) => (
          <div key={p.playerId} className={`live-row ${p.playerId === me?.playerId ? 'me' : ''}`}>
            <span>{faDigits(i + 1)}</span>
            <span className={`dot ${p.connected ? 'on' : 'off'}`} />
            <span style={{ flex: 1, fontWeight: 700 }}>{p.nickname}</span>
            <span className="answered-dot" style={p.answered ? { background: 'var(--gold)', boxShadow: '0 0 6px var(--gold)' } : {}} />
            <span className="sc">{faNumber(p.score)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function FamilyResults({ room, isHost, onRestart, onShare }) {
  const results = room.results || []
  const me = results.find(r => r.playerId === room.me?.playerId)
  // 2nd · 1st · 3rd — the champion always stands in the middle
  const slots = [results[1], results[0], results[2]].filter(Boolean)
  const place = r => results.indexOf(r) + 1
  return (
    <div className="fade-up fam-res">
      {me?.rank === 1 && <Confetti />}

      <div className="fam-res-head">
        <Crown size={54} className="crown" />
        <h1 className="fam-res-title">نبرد خانوادگی به پایان رسید</h1>
        <p className="fam-res-sub">اتاق {room.code} · {faDigits(results.length)} قهرمان</p>
      </div>

      <div className="fam-podium">
        {slots.map(r => {
          const p = place(r)
          return (
            <div className={`fam-step fam-step--${p}`} key={r.playerId}>
              <span className="fam-step-medal">{p === 1 ? '🥇' : p === 2 ? '🥈' : '🥉'}</span>
              <b className="fam-step-name">{r.nickname}</b>
              <span className="fam-step-score">{faNumber(r.score)}</span>
              <span className="fam-step-block">{faDigits(p)}</span>
            </div>
          )
        })}
      </div>

      <div className="fam-rank-list">
        {results.map(r => {
          const mine = r.playerId === room.me?.playerId
          return (
            <div key={r.playerId} className={`fam-rank-row ${mine ? 'is-me' : ''}`}>
              <span className="fam-rank-pos">{faDigits(r.rank)}</span>
              <span className="fam-rank-name">{r.nickname}{mine ? ' (تو)' : ''}</span>
              <span className="fam-rank-correct">{faDigits(r.correct)} درست</span>
              <span className="fam-rank-score">{faNumber(r.score)}</span>
            </div>
          )
        })}
      </div>

      <div className="fam-res-actions">
        <button className="fam-btn fam-btn--red" onClick={onShare}>اشتراک‌گذاری رتبه‌ها</button>
        {isHost ? (
          <button className="fam-btn fam-btn--gold" onClick={onRestart}>نبرد دوباره</button>
        ) : (
          <button className="fam-btn fam-btn--ghost" disabled>نبرد دوباره با میزبان</button>
        )}
        <Link className="fam-btn fam-btn--ghost fam-btn--wide" href="/">بازگشت به خانه</Link>
      </div>

      <p className="fam-res-note">نتیجهٔ این اتاق جدا از لیدربورد جهانی ذخیره شد؛ امتیاز خانوادگی در رتبهٔ عمومی اثر ندارد.</p>
    </div>
  )
}

