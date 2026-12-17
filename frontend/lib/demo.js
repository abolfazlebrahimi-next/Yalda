'use client'
// lib/demo.js — offline demo data + local game engines
//
// The whole frontend can be reviewed without the backend: when the API/socket is
// unreachable (or NEXT_PUBLIC_DEMO=1) the screens fall back to this module, which
// serves a fake leaderboard and runs the duel/family game loop locally in the
// browser. Nothing here touches the network.

export const DEMO = process.env.NEXT_PUBLIC_DEMO === '1' || process.env.NEXT_PUBLIC_DEMO === 'true'

/* ------------------------------------------------------------------ players */

const raw = [
  ['demo1', 'سهرابِ نیم‌روز', 1120, 9, 2, 11],
  ['demo2', 'رستم دستان', 1108, 8, 3, 11],
  ['demo3', 'گردآفرید', 1088, 7, 3, 11],
  ['demo4', 'تهمینه', 1074, 6, 2, 8],
  ['demo5', 'سیاوش', 1042, 5, 3, 8],
  ['demo6', 'فرنگیس', 1016, 5, 4, 9],
  ['demo7', 'اسفندیار', 998, 4, 3, 7],
  ['demo8', 'زالِ سپیدمو', 972, 4, 4, 8],
  ['demo9', 'رودابه', 940, 3, 3, 6],
  ['demo10', 'کاووس', 902, 3, 5, 8],
  ['demo11', 'بهرام', 864, 2, 4, 6],
  ['demo12', 'منیژه', 830, 1, 5, 6],
]

export const DEMO_PLAYERS = raw.map(([id, nickname, elo, wins, losses, matches]) => ({
  id,
  nickname,
  elo,
  wins,
  losses,
  draws: 0,
  matches,
  totalPoints: Math.round(elo * 1.9),
  winRate: Math.round((100 * wins) / matches),
  correctAnswers: Math.round(elo / 12),
}))

/* --------------------------------------------------- the six Shahnameh rivals */
// Offline stand-ins for the server-side bots: each one is a character from the
// cast, and its rating decides how often — and how fast — it answers.
export const DEMO_RIVALS = [
  { id: 'rival-rostam', nickname: 'رستم دستان', avatar: 'thinker', elo: 1240, motto: 'پهلوانِ هفت‌خوان' },
  { id: 'rival-sohrab', nickname: 'سهرابِ نیم‌روز', avatar: 'friend', elo: 1150, motto: 'جوانِ جویای نام' },
  { id: 'rival-faranak', nickname: 'فرانک', avatar: 'champion', elo: 1060, motto: 'مهرِ مادر' },
  { id: 'rival-shahrnaz', nickname: 'شهرناز', avatar: 'scholar', elo: 980, motto: 'بانویِ خردمند' },
  { id: 'rival-zahhak', nickname: 'ضحاکِ مارشانه', avatar: 'gamer', elo: 900, motto: 'جادوگرِ فریبکار' },
  { id: 'rival-kaveh', nickname: 'کاوهٔ آهنگر', avatar: 'yalda', elo: 820, motto: 'پرچمِ آزادی' },
]

/** close in rating to the player, with a little shuffle so it is not always the same face */
export function pickRival(elo = 1000) {
  const pool = DEMO_RIVALS
    .map(r => ({ ...r, gap: Math.abs(r.elo - elo) }))
    .sort((a, b) => a.gap - b.gap)
    .slice(0, 3)
  return pool[Math.floor(Math.random() * pool.length)]
}

/** 0..1 difficulty of a rival, straight from its rating (820 → 0 · 1240 → 1) */
export const rivalSkill = elo => Math.max(0, Math.min(1, ((Number(elo) || 1000) - 820) / 420))

export function demoLeaderboard(page = 1, size = 20) {
  const start = (page - 1) * size
  return {
    ok: true,
    entries: DEMO_PLAYERS.slice(start, start + size),
    total: DEMO_PLAYERS.length,
    page,
    pageSize: size,
    me: null,
    demo: true,
  }
}

export function demoMe(playerId, nickname) {
  if (!playerId) return null
  const idx = DEMO_PLAYERS.findIndex(p => p.id === playerId)
  if (idx >= 0) return { ...DEMO_PLAYERS[idx], rank: idx + 1, id: playerId }
  // a fresh device: sit the player right above the middle of the table
  const rank = 6
  return {
    id: playerId,
    nickname: nickname || 'پهلوانِ تازه',
    elo: DEMO_PLAYERS[rank - 2].elo + 4,
    wins: 3,
    losses: 2,
    draws: 0,
    matches: 5,
    totalPoints: 1040,
    winRate: 60,
    correctAnswers: 38,
    rank,
  }
}

/* ------------------------------------------------------------------ questions */

const Q = (category, difficulty, question, options, correctIndex, explanation) =>
  ({ category, difficulty, question, options, correctIndex, explanation })

export const DEMO_QUESTIONS = [
  Q('شاهنامه', 'easy', 'رستم در کدام کوه بزرگ شد؟', ['البرز', 'الوند', 'دماوند', 'تفتان'], 0,
    'زال را سیمرغ در کوه البرز پرورش داد و رستم نیز همان‌جا بالید.'),
  Q('شاهنامه', 'easy', 'چه کسی رستم را در نبرد با دیو سپید یاری کرد؟', ['رخش', 'سیمرغ', 'زال', 'بهرام'], 0,
    'رخش، اسب رستم، در همهٔ نبردها همراه او بود.'),
  Q('شاهنامه', 'medium', 'پدر سهراب که بود؟', ['رستم', 'سیاوش', 'اسفندیار', 'کاووس'], 0,
    'سهراب پسر رستم و تهمینه بود.'),
  Q('شاهنامه', 'medium', 'کی‌کاووس برای نجات از بند دیوان، رستم را به کدام سفر فرستاد؟', ['هفت‌خوان', 'هفت‌گنبد', 'هفت‌شهر', 'هفت‌دریا'], 0,
    'رستم در راه نجات کاووس، هفت‌خوان را پشت سر گذاشت.'),
  Q('شاهنامه', 'easy', 'نام اسب رستم چه بود؟', ['رخش', 'شبدیز', 'گل‌رنگ', 'سپید'], 0,
    'رخش، اسب افسانه‌ای رستم، همرنگ گل سرخ و سپید بود.'),
  Q('شاهنامه', 'medium', 'سیاوش از کدام سرزمین بود؟', ['ایران', 'توران', 'هند', 'روم'], 0,
    'سیاوش شاهزادهٔ ایرانی بود که به توران رفت.'),
  Q('شاهنامه', 'hard', 'در داستان سیاوش، سودابه همسر کدام شاه بود؟', ['کاووس', 'کیخسرو', 'گشتاسپ', 'جمشید'], 0,
    'سودابه همسر کی‌کاووس و نامادری سیاوش بود.'),
  Q('شاهنامه', 'medium', 'کیخسرو پسر که بود؟', ['سیاوش', 'رستم', 'تهمینه', 'افراسیاب'], 0,
    'کیخسرو فرزند سیاوش و فرنگیس بود.'),
  Q('شاهنامه', 'hard', 'کدام پهلوان برای یافتن کیخسرو به توران رفت؟', ['گیو', 'گودرز', 'بیژن', 'طوس'], 0,
    'گیو، پهلوان ایرانی، در جست‌وجوی کیخسرو به توران رفت.'),
  Q('شاهنامه', 'easy', 'شاهنامه اثر کیست؟', ['فردوسی', 'نظامی', 'سعدی', 'حافظ'], 0,
    'حکیم ابوالقاسم فردوسی، شاعر توس، سرایندهٔ شاهنامه است.'),
  Q('شاهنامه', 'medium', 'اسفندیار با چه شرطی حاضر به نبرد شد؟', ['پذیرش پادشاهی', 'دریافت گنج', 'آزادی برادران', 'ازدواج با خواهر شاه'], 0,
    'اسفندیار می‌خواست پادشاهی به او سپرده شود.'),
  Q('شاهنامه', 'hard', 'زال چه ویژگی ظاهری داشت؟', ['موی سپید', 'چشمان سبز', 'قد بلند', 'زخم صورت'], 0,
    'زال با موی سپید به دنیا آمد و از همین رو «زال زر» خوانده شد.'),
]

const shuffle = arr => {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** shuffle options so the right answer isn't always first */
function prepare(q) {
  const correct = q.options[q.correctIndex]
  const options = shuffle(q.options)
  return { ...q, id: q.question.slice(0, 12), options, correctIndex: options.indexOf(correct) }
}

/* ------------------------------------------------------------------ battle engine */

const QUESTION_MS = 15000
const REVEAL_MS = 1700

/**
 * Local duel: you vs one opponent. Emits states shaped exactly like the socket
 * payloads so the duel screen doesn't need to know it's offline.
 */
export function createDemoBattle({ me, opponent, questionCount = 7, onState, onFinish }) {
  const questions = shuffle(DEMO_QUESTIONS).slice(0, questionCount).map(prepare)
  const startAt = Date.now()
  const state = {
    kind: 'duel',
    matchId: 'demo-' + startAt,
    phase: 'intro',
    index: 0,
    totalQuestions: questions.length,
    phaseEndsAt: startAt + 1700,
    question: null,
    myOption: null,
    myPoints: 0,
    opponentPoints: 0,
    me: { playerId: me.id, nickname: me.nickname, score: 0, correct: 0, answered: 0, connected: true, abandoned: false },
    opponent: {
      playerId: opponent.id, nickname: opponent.nickname,
      avatar: opponent.avatar || null, elo: opponent.elo || 1000, isBot: true,
      score: 0, correct: 0, answered: 0, connected: true, abandoned: false,
    },
  }

  let timers = []
  let stopped = false
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t }

  const emit = () => { if (!stopped) onState({ ...state }) }

  const finish = () => {
    state.phase = 'finished'
    stopped = true
    timers.forEach(clearTimeout)
    const mine = state.me.score
    const theirs = state.opponent.score
    const myResult = mine > theirs ? 'win' : mine < theirs ? 'loss' : 'draw'
    onFinish({
      matchId: state.matchId,
      myResult,
      durationMs: Date.now() - startAt,
      me: {
        playerId: me.id,
        nickname: me.nickname,
        score: mine,
        correct: state.me.correct,
        wrong: state.me.answered - state.me.correct,
        unanswered: questions.length - state.me.answered,
        elo: me.elo || 1000,
        eloDelta: myResult === 'win' ? 12 : myResult === 'loss' ? -9 : 0,
        result: myResult,
      },
      opponent: {
        playerId: opponent.id,
        nickname: opponent.nickname,
        avatar: opponent.avatar || null,
        isBot: true,
        score: theirs,
        correct: state.opponent.correct,
      },
      newLeaderboardRank: Math.max(1, (me.rank || 7) - (myResult === 'win' ? 1 : 0)),
      demo: true,
    })
  }

  const reveal = () => {
    if (stopped) return
    applyBot()
    state.phase = 'reveal'
    state.phaseEndsAt = Date.now() + REVEAL_MS
    emit()
    later(() => {
      state.index += 1
      if (state.index >= questions.length) return finish()
      nextQuestion()
    }, REVEAL_MS)
  }

  // the rival's answer is decided up-front so it counts even when you answer fast
  let botApplied = true
  let botPlan = { correct: false, delay: 0 }

  const applyBot = () => {
    if (botApplied) return
    botApplied = true
    if (!botPlan.correct) { state.opponent.answered += 1; emit(); return }
    const speedBonus = Math.round(Math.max(0, 1 - botPlan.delay / QUESTION_MS) * 30)
    state.opponentPoints = 100 + speedBonus
    state.opponent.score += state.opponentPoints
    state.opponent.correct += 1
    state.opponent.answered += 1
    emit()
  }

  // the rival's difficulty follows its rating: strong characters answer more
  // often and faster, weak ones miss and think slowly
  const skill = rivalSkill(opponent.elo)
  const askOpponent = () => {
    const q = questions[state.index]
    const tweak = q.difficulty === 'hard' ? -0.14 : q.difficulty === 'medium' ? -0.02 : 0.06
    const accuracy = Math.min(0.95, Math.max(0.18, 0.28 + skill * 0.64 + tweak))
    const think = 1900 + Math.random() * Math.max(1200, QUESTION_MS - 4000) * (1.35 - skill)
    const delay = Math.max(900, Math.min(QUESTION_MS - 700, Math.round(think)))
    botPlan = { correct: Math.random() < accuracy, delay }
    botApplied = false
    later(applyBot, delay)
  }

  function nextQuestion() {
    if (stopped) return
    const q = questions[state.index]
    state.question = q
    state.phase = 'question'
    state.myOption = null
    state.myPoints = 0
    state.opponentPoints = 0
    state.phaseEndsAt = Date.now() + QUESTION_MS
    emit()
    askOpponent()
    later(() => { if (state.phase === 'question') { state.myOption = state.myOption ?? null; reveal() } }, QUESTION_MS + 60)
  }

  const engine = {
    start() {
      emit()
      later(() => nextQuestion(), 1700)
    },
    answer(option) {
      if (state.phase !== 'question' || state.myOption !== null) return false
      const q = questions[state.index]
      state.myOption = option
      state.me.answered += 1
      if (option === q.correctIndex) {
        const left = Math.max(0, state.phaseEndsAt - Date.now())
        const speedBonus = Math.round((left / QUESTION_MS) * 30)
        state.myPoints = 100 + speedBonus
        state.me.score += state.myPoints
        state.me.correct += 1
      }
      emit()
      // short beat, then reveal (the user shouldn't wait the full timer)
      later(() => { if (state.phase === 'question') reveal() }, 600)
      return true
    },
    stop() {
      stopped = true
      timers.forEach(clearTimeout)
      timers = []
    },
  }
  return engine
}

/* ------------------------------------------------------------------ family engine */

/**
 * Local family game: you + up to 4 relatives answering the same questions.
 * Returns a ranking when finished.
 */
export function createDemoRoom({ me, members, questionCount = 7, onState, onFinish }) {
  const bots = members.map((m, i) => ({
    id: m.id || `fam${i}`,
    nickname: m.nickname,
    score: 0,
    correct: 0,
    answered: 0,
    accuracy: m.accuracy || 0.6,
  }))
  const questions = shuffle(DEMO_QUESTIONS).slice(0, questionCount).map(prepare)
  const state = {
    code: 'DEMO24',
    phase: 'lobby',
    index: 0,
    totalQuestions: questions.length,
    phaseEndsAt: 0,
    question: null,
    myOption: null,
    myPoints: 0,
    me: { playerId: me.id, nickname: me.nickname, score: 0, correct: 0, answered: 0, connected: true },
    participants: [
      { playerId: me.id, nickname: me.nickname, score: 0, connected: true, isHost: true, me: true },
      ...bots.map(b => ({ playerId: b.id, nickname: b.nickname, score: 0, connected: true })),
    ],
  }

  let timers = []
  let stopped = false
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t }
  const emit = () => { if (!stopped) onState({ ...state, participants: state.participants.map(p => ({ ...p })) }) }

  const syncParticipants = () => {
    state.participants = [
      { playerId: me.id, nickname: me.nickname, score: state.me.score, connected: true, isHost: true, me: true },
      ...bots.map(b => ({ playerId: b.id, nickname: b.nickname, score: b.score, connected: true })),
    ]
  }

  const finish = () => {
    stopped = true
    timers.forEach(clearTimeout)
    syncParticipants()
    const ranking = state.participants
      .map(p => ({ ...p, correct: p.me ? state.me.correct : (bots.find(b => b.id === p.playerId)?.correct || 0) }))
      .sort((a, b) => b.score - a.score)
      .map((p, i) => ({ ...p, rank: i + 1 }))
    state.phase = 'finished'
    emit()
    onFinish({ code: state.code, ranking })
  }

  const reveal = () => {
    if (stopped) return
    settleBots()
    state.phase = 'reveal'
    state.phaseEndsAt = Date.now() + REVEAL_MS
    emit()
    later(() => {
      state.index += 1
      if (state.index >= questions.length) return finish()
      ask()
    }, REVEAL_MS)
  }

  let pending = []
  const settleBots = () => {
    if (!pending.length) return
    const list = pending
    pending = []
    list.forEach(({ bot, correct, delay }) => {
      if (!correct) { bot.answered += 1; return }
      const bonus = Math.round(Math.max(0, 1 - delay / QUESTION_MS) * 30)
      bot.score += 100 + bonus
      bot.correct += 1
      bot.answered += 1
    })
    syncParticipants()
    emit()
  }

  function ask() {
    if (stopped) return
    const q = questions[state.index]
    state.question = q
    state.phase = 'question'
    state.myOption = null
    state.myPoints = 0
    state.phaseEndsAt = Date.now() + QUESTION_MS
    emit()
    pending = bots.map(b => ({
      bot: b,
      correct: Math.random() <= b.accuracy,
      delay: 3000 + Math.random() * Math.max(2000, QUESTION_MS - 4000),
    }))
    pending.forEach((p, i) => later(() => {
      if (stopped) return
      // settle everyone whose time has come, keep the rest for the reveal
      const due = pending.filter(x => x.delay <= p.delay)
      pending = pending.filter(x => x.delay > p.delay)
      const list = due
      due.forEach(({ bot, correct, delay }) => {
        if (!correct) { bot.answered += 1; return }
        const bonus = Math.round(Math.max(0, 1 - delay / QUESTION_MS) * 30)
        bot.score += 100 + bonus
        bot.correct += 1
        bot.answered += 1
      })
      if (list.length) { syncParticipants(); emit() }
    }, p.delay))
    later(() => { if (state.phase === 'question') reveal() }, QUESTION_MS + 60)
  }

  return {
    start() {
      state.phase = 'question'
      state.index = 0
      ask()
    },
    answer(option) {
      if (state.phase !== 'question' || state.myOption !== null) return false
      const q = questions[state.index]
      state.myOption = option
      state.me.answered += 1
      if (option === q.correctIndex) {
        const left = Math.max(0, state.phaseEndsAt - Date.now())
        state.myPoints = 100 + Math.round((left / QUESTION_MS) * 30)
        state.me.score += state.myPoints
        state.me.correct += 1
      }
      syncParticipants()
      emit()
      later(() => { if (state.phase === 'question') reveal() }, 600)
      return true
    },
    stop() {
      stopped = true
      timers.forEach(clearTimeout)
      timers = []
    },
  }
}
