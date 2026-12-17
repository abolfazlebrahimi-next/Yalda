'use client'
// app/duel/page.jsx — نبرد تن‌به‌تن: matchmaking queue → synchronized battle → result
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSocket, useSession } from '@/lib/socket'
import { TopBar, CountdownRing, Confetti, NicknameGuard } from '@/components/ui'
import { WatermelonSlice, Star8, Crown, Trophy, SwordsIcon } from '@/components/art'
import ShareCard from '@/components/ShareCard'
import LeadForm from '@/components/LeadForm'
import { getIdentity } from '@/lib/identity'
import { faDigits, faNumber, heroTitle, formatDuration, DIFFICULTY_LABELS } from '@/lib/fa'

const LETTERS = ['الف', 'ب', 'ج', 'د']
const TIPS = [
  'پاداش سرعت: سریع‌تر پاسخ بدهی، تا ۳۰ امتیاز اضافه می‌گیری.',
  'رستم برای نجات کی‌کاووس، راه هفت‌خوان را در پیش گرفت.',
  'در هر نبرد ۱۰ پرسش مشترک بین تو و حریفت آمده است.',
  'اگر به سؤالی پاسخ ندهی، آن سؤال بدون امتیاز ثبت می‌شود.',
  'سیمرغ پرنده‌ای افسانه‌ای بود که زال را در کوهستان بزرگ کرد.',
  'رتبه‌بندی جهانی با امتیاز Elo به‌روز می‌شود؛ پیروزی‌ها مهم‌تر از هر چیزند.',
]

export default function DuelPage() {
  const router = useRouter()
  const { emit, connected, resume, offsetRef, replaced } = useSession()
  const [nickname, setNickname] = useState(null)
  const [view, setView] = useState('loading') // loading | nickname | queued | battle | result | aborted | timeout
  const [match, setMatch] = useState(null)          // duel:state
  const [result, setResult] = useState(null)        // duel:finished
  const [tipIdx, setTipIdx] = useState(0)
  const [rematchReq, setRematchReq] = useState(null)
  const [rematchSent, setRematchSent] = useState(false)
  const [toast, setToast] = useState(null)
  const [shareOpen, setShareOpen] = useState(false)
  const [queueHint, setQueueHint] = useState('')
  const selectedRef = useRef(null)

  // load identity
  useEffect(() => {
    const id = getIdentity()
    if (id.nickname) setNickname(id.nickname)
    else setView('nickname')
  }, [])

  // rotating tips while waiting
  useEffect(() => {
    const t = setInterval(() => setTipIdx(i => (i + 1) % TIPS.length), 4200)
    return () => clearInterval(t)
  }, [])

  // auto-join queue once we have a nickname and a live socket
  useEffect(() => {
    if (!connected || !nickname) return
    if (view !== 'loading') return
    if (resume.matchId) { setView('battle'); return }
    // show previous unfinished result screen on refresh instead of silently re-queueing
    try {
      const last = sessionStorage.getItem('duel_last_result')
      if (last) {
        setResult(JSON.parse(last)); setView('result'); return
      }
    } catch {}
    emit('duel:queue:join', null, (ack) => {
      if (ack?.ok) {
        if (ack.code === 'already' || ack.code === 'queued') setView('queued')
        else if (ack.code === 'in_match') setView('battle')
      } else {
        setQueueHint(ack?.message || 'ورود به صف ممکن نشد.')
        setView('timeout')
      }
    })
  }, [connected, nickname, view, resume.matchId])

  // socket events
  useEffect(() => {
    const socket = getSocket()
    const onState = (s) => {
      if (!s || s.kind !== 'duel') return
      setMatch(s)
      selectedRef.current = s.myOption
      setView(v => (v === 'result' || v === 'aborted' || v === 'timeout' ? v : 'battle'))
      setRematchReq(null)
      if (s.phase === 'reveal' && s.myPoints > 0) setToast({ id: Date.now(), text: `+${faNumber(s.myPoints)}` })
    }
    const onMatched = () => { setView('battle'); try { sessionStorage.removeItem('duel_last_result') } catch {} }
    const onFinished = (p) => {
      setResult(p)
      try { sessionStorage.setItem('duel_last_result', JSON.stringify(p)) } catch {}
      setView('result')
      setRematchSent(false)
    }
    const onAborted = () => setView('aborted')
    const onTimeout = () => { setView('timeout'); setQueueHint('چندی در صف ماندی و حریفی نیامد؛ دوباره تلاش کن.') }
    const onRematchReq = (p) => setRematchReq(p?.from || 'حریف')
    socket.on('duel:state', onState)
    socket.on('duel:matched', onMatched)
    socket.on('duel:finished', onFinished)
    socket.on('duel:aborted', onAborted)
    socket.on('duel:queue_timeout', onTimeout)
    socket.on('duel:rematch_request', onRematchReq)
    socket.on('duel:opponent_disconnected', () => {})
    return () => {
      socket.off('duel:state', onState)
      socket.off('duel:matched', onMatched)
      socket.off('duel:finished', onFinished)
      socket.off('duel:aborted', onAborted)
      socket.off('duel:queue_timeout', onTimeout)
      socket.off('duel:rematch_request', onRematchReq)
    }
  }, [])

  // toast cleanup
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1400)
    return () => clearTimeout(t)
  }, [toast])

  const answer = (option) => {
    if (!match || match.phase !== 'question') return
    if (selectedRef.current !== null && selectedRef.current !== undefined) return
    selectedRef.current = option
    setMatch(m => (m ? { ...m, myOption: option } : m))
    emit('duel:answer', { matchId: match.matchId, questionId: match.question.id, option }, (ack) => {
      if (!ack?.ok && ack?.code === 'duplicate') selectedRef.current = match.myOption
    })
  }

  const requestRematch = () => {
    setRematchSent(true)
    emit('duel:rematch', null, (ack) => {
      if (!ack?.ok) { setRematchSent(false); setQueueHint(ack?.message || '') }
    })
  }

  const cancelQueue = () => {
    emit('duel:queue:cancel', null, () => router.push('/'))
  }

  const sharePayload = result ? {
    mode: 'duel',
    nickname: result.me?.nickname,
    score: result.me?.score,
    title: heroTitle(result.me?.score || 0),
    url: typeof window !== 'undefined' ? window.location.origin : '',
  } : null

  if (replaced) {
    return (
      <main className="page">
        <TopBar />
        <div className="card ornate center-text mt-20">
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>از دستگاه یا تب دیگری وارد شده‌ای</h2>
          <p className="subtitle">هر قهرمان فقط در یک میدان می‌تواند باشد. این تب از بازی خارج شد.</p>
          <button className="btn btn-ghost mt-12" onClick={() => window.location.reload()}>برگشت به این تب</button>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <TopBar />
      {toast && <div className="pts-toast" key={toast.id}>{toast.text}</div>}

      {view === 'loading' && (
        <div className="matchmaking">
          <div className="orbit">
            <div className="orbit-ring" />
            <div className="pome"><WatermelonSlice size={110} /></div>
          </div>
          <p className="subtitle">در حال اتصال به میدان نبرد…</p>
        </div>
      )}

      {view === 'nickname' && (
        <NicknameGuard
          title="آماده نبرد تن‌به‌تنی؟"
          description="برای ورود به میدان، یک لقب حماسی برای خودت انتخاب کن."
          onDone={(v) => { setNickname(v); setView('loading') }}
          confirmLabel="ورود به صف نبرد"
        />
      )}

      {view === 'queued' && (
        <div className="matchmaking">
          <div className="orbit">
            <div className="orbit-ring" />
            <div className="pome"><WatermelonSlice size={120} /></div>
          </div>
          <h1 className="h-display h-gold" style={{ fontSize: 24 }}>در جست‌وجوی حریف شایسته…</h1>
          <p className="subtitle">{nickname} جان، شمشیرت را تیز کن؛ به‌محض پیدا شدن حریف واقعی، نبرد آغاز می‌شود.</p>
          <div className="tips-box">
            <p className="tip-line"><Star8 /> {TIPS[tipIdx]}</p>
          </div>
          {queueHint && <p className="hint">{queueHint}</p>}
          <button className="btn btn-ghost btn-block mt-16" onClick={cancelQueue}>لغو جست‌وجو و بازگشت</button>
        </div>
      )}

      {view === 'timeout' && (
        <div className="card ornate center-text mt-20">
          <WatermelonSlice size={80} />
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>هنوز حریفی نیامده</h2>
          <p className="subtitle">{queueHint || 'میدان کمی خلوت است؛ کمی بعد دوباره تلاش کن یا دوستانت را دعوت کن.'}</p>
          <div className="col mt-12">
            <button className="btn btn-gold btn-block" onClick={() => { setView('loading'); setQueueHint('') }}>تلاش دوباره</button>
            <Link className="btn btn-ghost btn-block" href="/">بازگشت به خانه</Link>
          </div>
        </div>
      )}

      {view === 'battle' && match && <BattleView match={match} offsetRef={offsetRef} onAnswer={answer} />}

      {view === 'battle' && !match && (
        <div className="matchmaking">
          <div className="orbit"><div className="orbit-ring" /><div className="pome"><WatermelonSlice size={110} /></div></div>
          <p className="subtitle">حریف پیدا شد! در حال آماده‌سازی میدان…</p>
        </div>
      )}

      {view === 'aborted' && (
        <div className="card ornate center-text mt-20">
          <SwordsIcon size={64} />
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>نبرد لغو شد</h2>
          <p className="subtitle">حریف میدان را ترک کرد و نبرد نیمه‌کاره ماند. هیچ امتیازی از تو کم نشد.</p>
          <div className="col mt-12">
            <button className="btn btn-gold btn-block" onClick={() => { setResult(null); setMatch(null); try { sessionStorage.removeItem('duel_last_result') } catch {}; setView('loading') }}>نبرد تازه</button>
            <Link className="btn btn-ghost btn-block" href="/">بازگشت به خانه</Link>
          </div>
        </div>
      )}

      {view === 'result' && result && (
        <ResultView
          result={result}
          nickname={nickname}
          onRematch={requestRematch}
          rematchSent={rematchSent}
          rematchReq={rematchReq}
          onAcceptRematch={requestRematch}
          onShare={() => setShareOpen(true)}
        />
      )}

      <ShareCard open={shareOpen} onClose={() => setShareOpen(false)} payload={sharePayload} />
      {view === 'result' && result && <LeadForm nickname={result.me?.nickname || nickname} />}
    </main>
  )
}

function BattleView({ match, offsetRef, onAnswer }) {
  const { phase, me, opponent, question, index, totalQuestions, phaseEndsAt } = match
  const showQuestion = phase === 'question' && question
  const isReveal = phase === 'reveal' && question
  return (
    <div className="fade-up">
      <div className="row center"><span className="round-chip">دور {faDigits(index + 1)} از {faDigits(totalQuestions)}</span></div>

      <div className="battle-plaques">
        <Plaque p={me} mine />
        <div className="vs-badge">VS</div>
        <Plaque p={opponent} />
      </div>

      {!me.connected && <div className="status-banner warn">اتصال تو قطع شده؛ در حال تلاش برای اتصال دوباره…</div>}
      {!opponent.connected && <div className="status-banner warn">حریف موقتاً از میدان خارج شده؛ اگر برنگردد، نبرد بدون او ادامه می‌یابد.</div>}
      {opponent.abandoned && <div className="status-banner warn">حریف نبرد را ترک کرد. ادامه سؤال‌ها بدون او حساب می‌شود.</div>}

      {phase === 'intro' && (
        <div className="intro-flash">
          نبرد شروع می‌شود…
          <span className="big">شمشیرها را بندان!</span>
        </div>
      )}

      {showQuestion && (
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
            {question.options.map((opt, i) => (
              <OptionButton
                key={i}
                text={opt}
                letter={LETTERS[i]}
                onClick={() => onAnswer(i)}
                disabled={match.myOption !== null && match.myOption !== undefined}
                selected={match.myOption === i}
                state="question"
              />
            ))}
          </div>
          {match.myOption !== null && match.myOption !== undefined && (
            <div className="status-banner ok mt-12">پاسخ تو ثبت شد؛ منتظر پاسخ حریف…</div>
          )}
        </div>
      )}

      {isReveal && (
        <div className="question-card">
          <div className="q-meta">
            <span className="q-chip">{question.category}</span>
            <span className="q-chip">{DIFFICULTY_LABELS[question.difficulty] || ''}</span>
          </div>
          <p className="q-text">{question.question}</p>
          <div className="options">
            {question.options.map((opt, i) => (
              <OptionButton
                key={i}
                text={opt}
                letter={LETTERS[i]}
                state="reveal"
                correct={i === question.correctIndex}
                wrong={match.myOption === i && i !== question.correctIndex}
                dim={match.myOption !== i && i !== question.correctIndex}
                points={match.myOption === i ? match.myPoints : 0}
              />
            ))}
          </div>
          <div className="explain-box">
            <b>راز میدان:</b> {question.explanation}
            <div className="row between mt-8 small" style={{ color: '#7a5020' }}>
              <span>امتیاز تو این دور: <b>{faNumber(match.myPoints || 0)}</b></span>
              <span>حریف: <b>{faNumber(match.opponentPoints || 0)}</b></span>
            </div>
          </div>
          {(match.myOption === null || match.myOption === undefined) && (
            <div className="status-banner warn">به این سؤال پاسخ ندادی!</div>
          )}
        </div>
      )}
    </div>
  )
}

function OptionButton({ text, letter, onClick, disabled, selected, state, correct, wrong, dim, points }) {
  const cls = ['option']
  if (state === 'question' && selected) cls.push('selected')
  if (state === 'reveal') {
    if (correct) cls.push('correct')
    else if (wrong) cls.push('wrong')
    else if (dim) cls.push('dim')
  }
  return (
    <button className={cls.join(' ')} onClick={onClick} disabled={disabled}>
      <span className="letter">{letter}</span>
      <span style={{ flex: 1 }}>{text}</span>
      {points > 0 && <span className="pts-badge">+{faNumber(points)}</span>}
    </button>
  )
}

function Plaque({ p, mine }) {
  return (
    <div className={`plaque ${p.connected === false ? 'offline' : ''}`}>
      <div className={`avatar ${mine ? '' : 'gold'}`}>{(p.nickname || '؟').slice(0, 1)}</div>
      <span className="nick">{p.nickname}</span>
      <span className="score">{faNumber(p.score)}</span>
      <span className="meta">
        {faDigits(p.correct)} درست {p.answered ? '• پاسخ داد' : p.abandoned ? '• ترک میدان' : ''}
      </span>
    </div>
  )
}

function ResultView({ result, nickname, onRematch, rematchSent, rematchReq, onAcceptRematch, onShare }) {
  const win = result.myResult === 'win'
  const draw = result.myResult === 'draw'
  const abandonedLoss = result.myResult === 'loss' && result.me?.result === 'abandoned'
  const { me, opponent } = result
  return (
    <div className="fade-up">
      {win && <Confetti />}
      <div className="result-hero">
        {win ? <Crown size={86} className="crown" /> : draw ? <Trophy size={72} /> : <SwordsIcon size={64} />}
        <h1 className="result-title" style={{ color: win ? 'var(--gold)' : draw ? 'var(--cream)' : '#ff9dab' }}>
          {win ? 'پیروزی حماسی!' : draw ? 'مساوی — نبردِ دلاوران' : abandonedLoss ? 'حریف غایب بود' : 'شکست دلاورانه'}
        </h1>
        <p className="result-sub">
          {win ? `${me.nickname} جان، نامت بر سنگ میدان حک شد!` : draw ? 'دو پهلوان هم‌سنگ بودید.' : 'پهلوان واقعی از شکست نمی‌ترسد؛ دوباره برخیز!'}
        </p>
        <div className="row center mt-12" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="elo-chip">امتیاز رتبه‌بندی: {faNumber(me.elo)} {me.eloDelta > 0 ? <b className="elo-up">▲ {faNumber(me.eloDelta)}</b> : me.eloDelta < 0 ? <b className="elo-down">▼ {faNumber(Math.abs(me.eloDelta))}</b> : null}</span>
          {result.newLeaderboardRank && <span className="elo-chip">رتبه تو: {faDigits(result.newLeaderboardRank)}</span>}
        </div>
        <p className="result-sub mt-8">عنوان تو: <b className="gold-text">{heroTitle(me.score)}</b></p>
      </div>

      <div className="battle-plaques">
        <Plaque p={{ ...me, connected: true, answered: false }} mine />
        <div className="vs-badge">VS</div>
        <Plaque p={{ ...opponent, connected: true, answered: false }} />
      </div>

      <div className="stat-grid">
        <StatCell v={faDigits(me.correct)} k="پاسخ درست" />
        <StatCell v={faDigits(me.wrong)} k="پاسخ غلط" />
        <StatCell v={faDigits(me.unanswered)} k="بدون پاسخ" />
        <StatCell v={formatDuration(result.durationMs)} k="طول نبرد" />
      </div>

      {rematchReq && (
        <div className="status-banner ok mt-12 row between">
          <span>{rematchReq} مسابقه دوباره می‌خواهد!</span>
          <button className="btn btn-gold btn-sm" onClick={onAcceptRematch}>می‌پذیرم</button>
        </div>
      )}

      <div className="actions-grid">
        <button className="btn btn-gold span-2" onClick={onRematch} disabled={rematchSent}>
          {rematchSent ? 'پیشنهاد مسابقه دوباره ارسال شد…' : 'مسابقه دوباره'}
        </button>
        <button className="btn btn-red" onClick={onShare}>اشتراک‌گذاری نتیجه</button>
        <Link className="btn btn-ghost" href="/leaderboard">مشاهده لیدربرد</Link>
        <Link className="btn btn-ghost span-2" href="/">بازگشت به خانه</Link>
      </div>
    </div>
  )
}

function StatCell({ v, k }) {
  return <div className="stat-cell"><div className="v">{v}</div><div className="k">{k}</div></div>
}
