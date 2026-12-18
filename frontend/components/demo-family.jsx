'use client'
// components/demo-family.jsx — offline family room: lobby → 8 questions → ranking
import { useEffect, useRef, useState } from 'react'
import { getIdentity } from '@/lib/identity'
import { createDemoRoom } from '@/lib/demo'
import { resolveAvatar } from '@/lib/avatars'
import { Avatar } from '@/components/light'
import { faDigits, faNumber, khanLabel } from '@/lib/fa'

const RELATIVES = [
  { id: 'fam-mom', nickname: 'مامان', accuracy: 0.78 },
  { id: 'fam-dad', nickname: 'بابا', accuracy: 0.7 },
  { id: 'fam-arash', nickname: 'آرش', accuracy: 0.55 },
]

const LETTERS = ['الف', 'ب', 'ج', 'د']

export default function DemoFamily({ nickname, onPhase, onExit }) {
  const [phase, setPhase] = useState('lobby') // lobby | playing | ranking
  const [room, setRoom] = useState(null)
  const [ranking, setRanking] = useState(null)
  const [left, setLeft] = useState(0)
  const engineRef = useRef(null)
  const me = useRef(getIdentity())

  useEffect(() => () => { if (engineRef.current) engineRef.current.stop() }, [])
  // let the page know when the match owns the screen (the nav steps aside)
  useEffect(() => { if (onPhase) onPhase(phase) }, [phase, onPhase])

  // countdown for the current question
  useEffect(() => {
    if (phase !== 'playing' || !room?.phaseEndsAt) return
    const tick = () => setLeft(Math.max(0, Math.ceil((room.phaseEndsAt - Date.now()) / 1000)))
    tick()
    const t = setInterval(tick, 250)
    return () => clearInterval(t)
  }, [phase, room?.phaseEndsAt, room?.index])

  const start = () => {
    const engine = createDemoRoom({
      me: { id: me.current.playerId, nickname: nickname || 'تو' },
      members: RELATIVES,
      questionCount: 7,
      onState: s => { setRoom(s); setPhase('playing') },
      onFinish: r => { setRanking(r.ranking); setPhase('ranking') },
    })
    engineRef.current = engine
    engine.start()
  }

  const answer = i => {
    if (!engineRef.current) return
    engineRef.current.answer(i)
  }

  const again = () => {
    if (engineRef.current) engineRef.current.stop()
    engineRef.current = null
    setRoom(null)
    setRanking(null)
    setPhase('lobby')
  }

  /* ---------------- lobby ---------------- */
  if (phase === 'lobby') {
    const members = [{ id: me.current.playerId, nickname: nickname || 'تو', me: true }, ...RELATIVES]
    return (
      <>
        <div className="demo-banner">
          <b>اتاق نمایشی</b>
          <span>این اتاق تمرینی است: با سه مهمان فقط روی همین دستگاه اجرا می‌شود و نتیجه‌ای ذخیره نمی‌شود.</span>
        </div>

        <div className="card mt-16 fade-up">
          <div className="section-title">اتاق خانوادگی «یلدا»</div>
          <div className="room-ticket">
            <p className="field-label center-text">کد دعوت</p>
            <p className="room-code">DEMO24</p>
            <p className="hint center-text">۴ نفر آماده‌اند · هفت‌خوان شاهنامه</p>
          </div>

          <div className="participants">
            {members.map(m => {
              const av = resolveAvatar(undefined, m.id)
              return (
                <div key={m.id} className="row" style={{ gap: 8, alignItems: 'center' }}>
                  <Avatar avatar={av} size={32} />
                  <span style={{ fontSize: 12, fontWeight: 700 }}>
                    {m.nickname}{m.me ? ' (تو)' : ''}
                  </span>
                </div>
              )
            })}
          </div>

          <button className="btn btn-gold btn-block mt-16" onClick={start}>شروع بازی خانوادگی</button>
          {onExit && (
            <button className="btn btn-ghost btn-block mt-8" onClick={onExit}>بازگشت به انتخاب اتاق</button>
          )}
        </div>
      </>
    )
  }

  /* ---------------- playing ---------------- */
  if (phase === 'playing' && room?.question) {
    const q = room.question
    const done = room.myOption !== null && room.myOption !== undefined
    const reveal = room.phase === 'reveal'
    return (
      <div className="fade-up">
        <div className="row center" style={{ gap: 8 }}>
          <span className="round-chip">{khanLabel(room.index)} <i>از {faDigits(room.totalQuestions)}</i></span>
          <span className="round-chip">{reveal ? 'پاسخ' : `${faDigits(left)} ثانیه`}</span>
        </div>

        <div className="live-board">
          {room.participants.map(p => (
            <div key={p.playerId} className="row between" style={{ alignItems: 'center' }}>
              <span className="row" style={{ gap: 6, alignItems: 'center' }}>
                <Avatar avatar={resolveAvatar(undefined, p.playerId)} size={22} />
                <span style={{ fontSize: 11, fontWeight: 700 }}>{p.nickname}{p.me ? ' (تو)' : ''}</span>
              </span>
              <span style={{ fontSize: 11, fontWeight: 900 }}>{faNumber(p.score)}</span>
            </div>
          ))}
        </div>

        <div className="question-card">
          <div className="q-meta">
            <span className="q-chip">{q.category}</span>
            <span className="q-chip">حالت نمایش</span>
          </div>
          <p className="q-text">{q.question}</p>
          <div className="options">
            {q.options.map((opt, i) => {
              const correct = reveal && i === q.correctIndex
              const wrong = reveal && room.myOption === i && i !== q.correctIndex
              const dim = reveal && room.myOption !== i && i !== q.correctIndex
              return (
                <button
                  key={i}
                  className={`option ${room.myOption === i && !reveal ? 'selected' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''} ${dim ? 'dim' : ''}`}
                  disabled={done}
                  onClick={() => answer(i)}
                >
                  <span className="letter">{LETTERS[i]}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                </button>
              )
            })}
          </div>
          {reveal && <div className="explain-box"><b>راز میدان:</b> {q.explanation}</div>}
        </div>
      </div>
    )
  }

  /* ---------------- ranking ---------------- */
  if (phase === 'ranking') {
    return (
      <div className="fade-up">
        <h1 className="h-display" style={{ fontSize: 22 }}>جدول خانوادگی</h1>
        <p className="subtitle">امتیازها فقط در همین دستگاه محاسبه شده‌اند.</p>

        <div className="rank-list mt-16">
          {(ranking || []).map(r => (
            <div key={r.playerId} className={`rank-row pos-${r.rank} ${r.me ? 'me' : ''}`}>
              <span className="pos">{faDigits(r.rank)}</span>
              <span className="lbr-av" style={{ width: 26, height: 26, background: '#fff' }}>
                <img src={resolveAvatar(undefined, r.playerId).face} alt="" />
              </span>
              <span className="nm">{r.nickname}{r.me ? ' (تو)' : ''}</span>
              <span className="sc">{faNumber(r.score)}</span>
            </div>
          ))}
        </div>

        <div className="actions-grid">
          <button className="btn btn-gold" onClick={again}>اتاق تازه</button>
          <button className="btn btn-ghost" onClick={again}>بازگشت</button>
        </div>
      </div>
    )
  }

  return <p className="subtitle">در حال آماده‌سازی میدان…</p>
}
