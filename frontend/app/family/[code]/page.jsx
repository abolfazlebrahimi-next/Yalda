'use client'
// app/family/[code]/page.jsx — family room: lobby → synchronized family game → final ranking
import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import QRCode from 'qrcode'
import { getSocket, useSession } from '@/lib/socket'
import { CountdownRing, Confetti, NicknameGuard, OrnamentDivider } from '@/components/ui'
import { WatermelonSlice, Star8, Crown, Lantern } from '@/components/art'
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
    <main className={`lt page ${inPlay ? 'is-playing' : ''}`}>
      <LightHead chip="اتاق خانوادگی" />
      {toast && <div className="pts-toast" key={toast.id}>{toast.text}</div>}

      {room.status === 'lobby' && (
        <div className="fade-up">
          <div className="row center" style={{ gap: 6 }}>
            <Lantern size={26} />
            <h1 className="h-display h-gold" style={{ fontSize: 22 }}>اتاق خانوادگی آماده است</h1>
          </div>

          <div className="room-ticket">
            <p className="label">کد دعوت اتاق را با خانواده به اشتراک بگذار</p>
            <div className="room-code">{room.code.split('').map((ch, i) => <span key={i}>{ch}</span>)}</div>
            <div className="ticket-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => copy(room.code, 'code')}>{copied === 'code' ? 'کپی شد!' : 'کپی کد'}</button>
              <button className="btn btn-ghost btn-sm" onClick={() => copy(inviteLink, 'link')}>{copied === 'link' ? 'کپی شد!' : 'کپی لینک دعوت'}</button>
            </div>
          </div>

          <div className="row mt-16" style={{ gap: 14, justifyContent: 'center', alignItems: 'center' }}>
            {qr && <div className="qr-box"><img src={qr} alt="بارکد دعوت به اتاق" /></div>}
            <div className="col" style={{ flex: 1, maxWidth: 220 }}>
              <p className="hint">بازیکن جدید؟ با دوربین گوشی بارکد را بخوان یا کد ۶ نویسه‌ای را در «رقابت خانوادگی» وارد کن.</p>
              <p className="hint">{faDigits(room.participants.length)}/{faDigits(room.maxPlayers)} بازیکن — {faDigits(connectedCount)} آنلاین</p>
            </div>
          </div>

          <OrnamentDivider>بازیکنان اتاق</OrnamentDivider>
          <div className="participants">
            {room.participants.map(p => (
              <div key={p.playerId} className={`participant-card ${p.connected ? '' : 'offline'}`}>
                <span className={`dot ${p.connected ? 'on' : 'off'}`} />
                <span className="nick">{p.nickname}{p.playerId === room.me?.playerId ? ' (تو)' : ''}</span>
                {p.isHost && <span className="host-crown" title="میزبان"><Crown size={20} /></span>}
              </div>
            ))}
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="col mt-16">
            {isHost ? (
              <>
                <button className="btn btn-gold btn-block" onClick={startGame} disabled={connectedCount < 2}>
                  شروع نبرد خانوادگی
                </button>
                {connectedCount < 2 && <p className="hint center-text">حداقل ۲ نفر لازم است تا نبرد آغاز شود.</p>}
              </>
            ) : (
              <div className="status-banner ok">همه چیز آماده است؛ منتظر شروع بازی توسط میزبان…</div>
            )}
            <button className="btn btn-ghost btn-block" onClick={leave}>ترک اتاق</button>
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
  const top3 = results.slice(0, 3)
  const order = [1, 0, 2] // 2nd, 1st, 3rd
  const me = results.find(r => r.playerId === room.me?.playerId)
  return (
    <div className="fade-up">
      {me?.rank === 1 && <Confetti />}
      <div className="result-hero">
        <Crown size={72} className="crown" />
        <h1 className="result-title h-gold">نبرد خانوادگی به پایان رسید!</h1>
        <p className="result-sub">اتاق {room.code} — {faDigits(results.length)} قهرمان</p>
      </div>

      <div className="podium">
        {order.filter(idx => top3[idx]).map((idx) => {
          const r = top3[idx]
          const bar = idx === 0 ? 'b1' : idx === 1 ? 'b2' : 'b3'
          return (
            <div className="col" key={r.playerId} style={{ gap: 6 }}>
              <span>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
              <span className="nick">{r.nickname}</span>
              <span className="sc">{faNumber(r.score)}</span>
              <div className={`bar ${bar}`} />
            </div>
          )
        })}
      </div>

      <div className="rank-list">
        {results.map(r => (
          <div key={r.playerId} className={`rank-row pos-${r.rank} ${r.playerId === room.me?.playerId ? 'me' : ''}`}>
            <span className="pos">{faDigits(r.rank)}</span>
            <span className="nm">{r.nickname}{r.playerId === room.me?.playerId ? ' (تو)' : ''}</span>
            <span className="small muted">{faDigits(r.correct)} درست</span>
            <span className="sc">{faNumber(r.score)}</span>
          </div>
        ))}
      </div>

      <div className="actions-grid">
        <button className="btn btn-red" onClick={onShare}>اشتراک‌گذاری رتبه‌ها</button>
        {isHost ? (
          <button className="btn btn-gold" onClick={onRestart}>نبرد دوباره</button>
        ) : (
          <button className="btn btn-ghost" onClick={() => window.location.reload()} disabled>نبرد دوباره (توسط میزبان)</button>
        )}
        <Link className="btn btn-ghost span-2" href="/">بازگشت به خانه</Link>
      </div>
      <p className="hint center-text mt-8">نتیجه این اتاق جدا از لیدربرد جهانی ذخیره شد؛ امتیازهای خانوادگی در رتبه‌بندی عمومی اثر ندارد.</p>
    </div>
  )
}
