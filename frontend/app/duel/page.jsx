'use client'
// app/duel/page.jsx — نبرد تن‌به‌تن: matchmaking queue → synchronized battle → result
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSocket, useSession } from '@/lib/socket'
import { CountdownRing, Confetti, NicknameGuard } from '@/components/ui'
import { WatermelonSlice, Star8, Crown, Trophy, SwordsIcon } from '@/components/art'
import ShareCard from '@/components/ShareCard'
import { ResultSheet } from '@/components/result-sheet'
import { getIdentity, isSignedIn } from '@/lib/identity'
import { faDigits, faNumber, heroTitle, formatDuration, DIFFICULTY_LABELS, khanLabel } from '@/lib/fa'
import { createDemoBattle, pickRival, demoMe } from '@/lib/demo'
import { siteUrl } from '@/lib/site'
import { resolveAvatar } from '@/lib/avatars'
import { Avatar } from '@/components/light'
import { LightHead, TabBar } from '@/components/light'

const LETTERS = ['الف', 'ب', 'ج', 'د']
const TIPS = [
  'پاداش سرعت: سریع‌تر پاسخ بدهی، تا ۳۰ امتیاز اضافه می‌گیری.',
  'رستم برای نجات کی‌کاووس، راه هفت‌خوان را در پیش گرفت.',
  'در هر نبرد هفت پرسش (هفت‌خوان) مشترک بین تو و حریفت آمده است.',
  'اگر به سؤالی پاسخ ندهی، آن سؤال بدون امتیاز ثبت می‌شود.',
  'سیمرغ پرنده‌ای افسانه‌ای بود که زال را در کوهستان بزرگ کرد.',
  'رتبه‌بندی جهانی با امتیاز Elo به‌روز می‌شود؛ پیروزی‌ها مهم‌تر از هر چیزند.',
]

export default function DuelPage() {
  const router = useRouter()
  const { emit, connected, resume, offsetRef, replaced } = useSession()
  const [nickname, setNickname] = useState(null)
  const [myAvatar, setMyAvatar] = useState(null)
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
  const [demo, setDemo] = useState(false)
  const demoRef = useRef(null)
  const [demoRunId, setDemoRunId] = useState(0) // bump to (re)start the local demo match

  // load identity — the duel needs a signed-in hero
  useEffect(() => {
    const id = getIdentity()
    setMyAvatar(id.avatar || null)
    if (!isSignedIn(id)) { router.replace('/login?next=/duel'); return }
    if (id.nickname) setNickname(id.nickname)
    else setView('nickname')
  }, [router])

  // no backend? fall back to the local demo match after a short grace period
  useEffect(() => {
    if (connected) { setDemo(false); return }
    const t = setTimeout(() => setDemo(true), 2200)
    return () => clearTimeout(t)
  }, [connected])

  // local demo match: queue for a moment, then play against a demo rival.
  // demoRunId is a dependency so «مسابقهٔ دوباره» can restart the loop reliably
  // (refs don't trigger effects — the old ref-based gate left the screen stuck on loading)
  useEffect(() => {
    if (!demo || !nickname) return
    setView('queued')
    const id = getIdentity()
    const start = setTimeout(() => {
      const me = demoMe(id.playerId, nickname)
      // a character from the cast steps in; the closer its rating to yours,
      // the harder it plays
      const opp = pickRival(me.elo)
      const engine = createDemoBattle({
        me,
        opponent: opp,
        questionCount: 7,
        onState: (s) => {
          setMatch(s)
          selectedRef.current = s.myOption
          setView(v => (v === 'result' || v === 'aborted' ? v : 'battle'))
          if (s.phase === 'reveal' && s.myPoints > 0) setToast({ id: Date.now(), text: `+${faNumber(s.myPoints)}` })
        },
        onFinish: (p) => { setResult({ ...p, me: { ...p.me, avatar: id.avatar || null } }); setView('result'); setRematchSent(false) },
      })
      demoRef.current = engine
      engine.start()
    }, 1900)
    return () => {
      clearTimeout(start)
      if (demoRef.current) { demoRef.current.stop(); demoRef.current = null }
    }
  }, [demo, nickname, demoRunId])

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
      const id = getIdentity()
      const withAvatars = { ...p, me: { ...p.me, avatar: p.me?.avatar || id?.avatar || null } }
      setResult(withAvatars)
      try { sessionStorage.setItem('duel_last_result', JSON.stringify(withAvatars)) } catch {}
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

  // rematch must never wedge: if the rival never answers (ack lost, socket
  // dropped, server restarted), leave the result screen and re-join the queue
  useEffect(() => {
    if (!rematchSent || view !== 'result') return
    const t = setTimeout(() => {
      setRematchSent(false)
      setQueueHint('حریف برای مسابقهٔ دوباره پاسخ نداد؛ دوباره وارد صف می‌شویم…')
      setView('loading')
    }, 8000)
    return () => clearTimeout(t)
  }, [rematchSent, view])

  // the socket died while we were waiting for the rival's rematch — make the
  // button clickable again right away (demo/queue path takes over from here)
  useEffect(() => {
    if (!connected && rematchSent) setRematchSent(false)
  }, [connected, rematchSent])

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
    if (demoRef.current) { demoRef.current.answer(option); return }
    setMatch(m => (m ? { ...m, myOption: option } : m))
    emit('duel:answer', { matchId: match.matchId, questionId: match.question.id, option }, (ack) => {
      if (!ack?.ok && ack?.code === 'duplicate') selectedRef.current = match.myOption
    })
  }

  const requestRematch = () => {
    // offline demo (or the realtime server is simply gone): stop the old engine
    // and kick off a fresh local match. demoRunId (a state) re-runs the demo
    // effect — just flipping a ref did nothing.
    if (demoRef.current || demo || !connected) {
      if (demoRef.current) { demoRef.current.stop(); demoRef.current = null }
      setResult(null)
      setMatch(null)
      setRematchReq(null)
      setRematchSent(false)
      setQueueHint('')
      setView('loading')
      setDemoRunId(n => n + 1)
      return
    }
    setRematchSent(true)
    emit('duel:rematch', null, (ack) => {
      // the server refused (opponent gone, match expired, …) — never stay stuck:
      // surface the reason and re-join the queue so the button always works
      if (!ack?.ok) {
        setRematchSent(false)
        setQueueHint(ack?.message || 'مسابقهٔ دوباره ممکن نشد؛ دوباره وارد صف می‌شویم.')
        setView('loading')
      }
    })
  }

  const cancelQueue = () => {
    if (demoRef.current) { demoRef.current.stop(); demoRef.current = null; router.push('/'); return }
    emit('duel:queue:cancel', null, () => router.push('/'))
  }

  // «بستن» — close the final menu for good: forget the stored result so it never
  // shows again on this device, stop any demo engine and leave the duel screen
  const closeResult = () => {
    if (demoRef.current) { demoRef.current.stop(); demoRef.current = null }
    try { sessionStorage.removeItem('duel_last_result') } catch {}
    setResult(null)
    setMatch(null)
    setRematchReq(null)
    setRematchSent(false)
    setQueueHint('')
    router.push('/')
  }

  const sharePayload = result ? {
    mode: 'duel',
    nickname: result.me?.nickname,
    score: result.me?.score,
    title: heroTitle(result.me?.score || 0),
    url: siteUrl(result.shareUrl),
    // everything the card needs to look like the app (both characters + stats)
    me: result.me,
    opponent: result.opponent,
    myResult: result.myResult,
    avatar: myAvatar,
    playerId: result.me?.playerId,
  } : null

  if (replaced) {
    return (
      <main className="lt page">
        <LightHead chip={null} />
        <div className="card ornate center-text mt-20">
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>از دستگاه یا تب دیگری وارد شده‌ای</h2>
          <p className="subtitle">هر قهرمان فقط در یک میدان می‌تواند باشد. این تب از بازی خارج شد.</p>
          <button className="btn btn-ghost mt-12" onClick={() => window.location.reload()}>برگشت به این تب</button>
        </div>
      </main>
    )
  }

  return (
    <main className={`lt page ${view === 'battle' ? 'is-playing' : ''}`}>
      <LightHead chip={demo ? 'حالت نمایش' : null} />
      {demo && (
        <div className="demo-banner">
          <b>الان به میدان آنلاین وصل نیستیم</b>
          <span>می‌توانی تمرینی بازی کنی؛ حریفت یکی از شخصیت‌های شاهنامه است و امتیاز این نبرد ذخیره نمی‌شود.</span>
        </div>
      )}
      {toast && <div className="pts-toast" key={toast.id}>{toast.text}</div>}

      {view === 'loading' && (
        <div className="matchmaking">
          <div className="art-frame">
            <img src="/art/hero-girl-gamer.webp" alt="" />
          </div>
          <p className="subtitle">در حال اتصال…</p>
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
          <div className="art-frame">
            <img src="/art/hero-girl-gamer.webp" alt="" />
          </div>
          <h1 className="h-display h-gold" style={{ fontSize: 24 }}>در جست‌وجوی حریف شایسته…</h1>
          <p className="subtitle">
            {nickname} جان، شمشیرت را تیز کن؛ اگر بازیکن آنلاینی نباشد، یکی از شخصیت‌های شاهنامه
            به میدان می‌آید و هرچه امتیازش بالاتر باشد، سخت‌تر بازی می‌کند.
          </p>
          <div className="tips-box">
            <p className="tip-line"><Star8 /> {TIPS[tipIdx]}</p>
          </div>
          {queueHint && <p className="hint">{queueHint}</p>}
          <button className="btn btn-ghost btn-block mt-16" onClick={cancelQueue}>لغو جست‌وجو و بازگشت</button>
        </div>
      )}

      {view === 'timeout' && (
        <div className="card ornate center-text mt-20">
          <div className="art-frame case-art-frame"><img src="/art/hero-boy.webp" alt="" /></div>
          <h2 className="h-display h-gold" style={{ fontSize: 20 }}>هنوز حریفی نیامده</h2>
          <p className="subtitle">{queueHint || 'میدان کمی خلوت است؛ کمی بعد دوباره تلاش کن یا دوستانت را دعوت کن.'}</p>
          <div className="col mt-12">
            <button className="btn btn-gold btn-block" onClick={() => { setView('loading'); setQueueHint('') }}>تلاش دوباره</button>
            <Link className="btn btn-ghost btn-block" href="/">بازگشت به خانه</Link>
          </div>
        </div>
      )}

      {view === 'battle' && match && <BattleView match={match} offsetRef={offsetRef} onAnswer={answer} myAvatar={myAvatar} />}

      {view === 'battle' && !match && (
        <div className="matchmaking">
          <div className="art-frame"><img src="/art/hero-girl-gamer.webp" alt="" /></div>
          <p className="subtitle">حریف پیدا شد! در حال آماده‌سازی میدان…</p>
        </div>
      )}

      {view === 'aborted' && (
        <div className="card ornate center-text mt-20">
          <div className="art-frame case-art-frame"><img src="/art/hero-boy-book.webp" alt="" /></div>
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
          onClose={closeResult}
        />
      )}

      <ShareCard open={shareOpen} onClose={() => setShareOpen(false)} payload={sharePayload} />
    
      <TabBar active="duel" />
    </main>
  )
}

function BattleView({ match, offsetRef, onAnswer, myAvatar }) {
  const { phase, me, opponent, question, index, totalQuestions, phaseEndsAt } = match
  const showQuestion = phase === 'question' && question
  const isReveal = phase === 'reveal' && question
  return (
    <div className="fade-up">
      <div className="row center"><span className="round-chip">{khanLabel(index)} <i>از {faDigits(totalQuestions)}</i></span></div>

      <div className="battle-plaques">
        <Plaque p={me} mine avatarId={myAvatar} />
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
              <span>امتیاز تو در این خان: <b>{faNumber(match.myPoints || 0)}</b></span>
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

function Plaque({ p, mine, avatarId }) {
  return (
    <div className={`plaque ${p.connected === false ? 'offline' : ''}`}>
      <Avatar avatar={resolveAvatar(p.avatar || (mine ? avatarId : null), p.playerId)} size={46} className={mine ? '' : 'gold'} />
      <span className="nick">{p.nickname}</span>
      <span className="score">{faNumber(p.score)}</span>
      <span className="meta">
        {faDigits(p.correct)} درست {p.answered ? '• پاسخ داد' : p.abandoned ? '• ترک میدان' : ''}
      </span>
    </div>
  )
}

function ResultView({ result, nickname, onRematch, rematchSent, rematchReq, onAcceptRematch, onShare, onClose }) {
  return (
    <div className="fade-up">
      {result.myResult === 'win' && <Confetti />}
      <ResultSheet
        me={result.me}
        opponent={result.opponent}
        myResult={result.myResult}
        durationMs={result.durationMs}
        newLeaderboardRank={result.newLeaderboardRank}
        rematchReq={rematchReq}
        rematchSent={rematchSent}
        onRematch={onRematch}
        onAcceptRematch={onAcceptRematch}
        onShare={onShare}
        onClose={onClose}
        heroTitle={heroTitle(result.me?.score || 0)}
      />
    </div>
  )
}
