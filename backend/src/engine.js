// backend/src/engine.js — server-authoritative real-time game engine (duel matchmaking + family rooms)
//
// The engine keeps hot game state in memory and writes through to MySQL:
// every DB call is awaited (mysql2 is async), and every timer callback runs
// through `settle()` so a rejected promise can never crash the process.
const crypto = require('crypto')
const DB = require('./db')
const C = require('./constants')

const QUESTION_TIME = C.QUESTION_TIME
const REVEAL_TIME = C.REVEAL_TIME
const INTRO_TIME = C.INTRO_TIME
const QUEUE_TTL = C.QUEUE_TTL
const DISCONNECT_GRACE = C.DISCONNECT_GRACE
const QUESTIONS_PER_MATCH = C.QUESTIONS_PER_MATCH
const MAX_ROOM_PLAYERS = C.MAX_ROOM_PLAYERS
const MIN_ROOM_PLAYERS = C.MIN_ROOM_PLAYERS
const ELO_K = C.ELO_K
const SPEED_BONUS = C.SPEED_BONUS
const CODE_ALPHABET = C.CODE_ALPHABET
const BOT_FALLBACK_MS = C.BOT_FALLBACK_MS
const BOT_CHARACTERS = C.BOT_CHARACTERS

const now = () => Date.now()
const uid = () => crypto.randomUUID()

/** fire-and-forget helper for async work started from timers/sockets */
const settle = (p) => {
  if (p && typeof p.catch === 'function') p.catch(err => console.error('[engine] async error:', err && err.message ? err.message : err))
  return p
}

function pickBotFor(elo = 1000) {
  // نزدیک‌ترین شخصیت به امتیاز بازیکن؛ کمی تصادفی تا همیشه یک نفر نباشد
  const pool = BOT_CHARACTERS
    .map(c => ({ ...c, gap: Math.abs(c.elo - elo) }))
    .sort((a, b) => a.gap - b.gap)
    .slice(0, 3)
  return pool[Math.floor(Math.random() * pool.length)]
}

/** 0..1 — from the character's rating (820 → ~0, 1240 → 1) */
const skillOf = elo => Math.max(0, Math.min(1, ((Number(elo) || 1000) - 820) / 420))

function genCode(existing) {
  let code = ''
  do {
    code = Array.from({ length: 6 }, () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]).join('')
  } while (existing.has(code))
  return code
}

class Engine {
  constructor(io) {
    this.io = io
    this.sessions = new Map()       // playerId -> { socket, playerId, nickname, avatar }
    this.queue = new Map()          // playerId -> { joinedAt, timer }
    this.matches = new Map()        // matchId -> match
    this.rooms = new Map()          // code -> room
    this.playerMatch = new Map()    // playerId -> matchId
    this.playerRoom = new Map()     // playerId -> room code
    this.rematch = new Map()        // matchId -> Set(playerId)
    this.roomCodes = new Set()
  }

  /** restore open family rooms left over from a previous process, then start the sweeper */
  async init() {
    await this.loadActiveRooms()
    this.startSweeper()
  }

  // ---------- helpers ----------
  safeStr(v, max = 40) {
    if (typeof v !== 'string') return null
    const t = v.trim().replace(/\s+/g, ' ').slice(0, max)
    return t.length ? t : null
  }
  isId(v) {
    return typeof v === 'string' && /^[a-zA-Z0-9-_]{8,64}$/.test(v)
  }
  emitToPlayer(playerId, event, payload) {
    const s = this.sessions.get(playerId)
    if (s && s.socket) s.socket.emit(event, payload)
  }
  disconnected(pid) {
    return !this.sessions.has(pid)
  }

  async loadActiveRooms() {
    // resume family rooms that were left open (lobby/active) after a server restart
    const rows = await DB.query("SELECT * FROM family_rooms WHERE status IN ('lobby','active')")
    const RESTORE_WINDOW_MS = 30 * 60 * 1000
    let restored = 0
    for (const r of rows) {
      const createdMs = Date.parse(String(r.created_at).replace(' ', 'T') + 'Z') || 0
      if (Date.now() - createdMs > RESTORE_WINDOW_MS) {
        // stale room from before the restart — nobody can be waiting in it anymore
        await DB.run("UPDATE family_rooms SET status = 'closed', finished_at = CURRENT_TIMESTAMP WHERE id = ?", [r.id])
        continue
      }
      const parts = await DB.query('SELECT * FROM room_participants WHERE room_id = ?', [r.id])
      const room = {
        id: r.id, code: r.code, hostId: r.host_player_id, status: 'lobby',
        qids: null, index: -1, phase: 'lobby', phaseEndsAt: 0, timer: null,
        createdAt: now(),
        parts: new Map(parts.map(p => [p.player_id, {
          playerId: p.player_id, nickname: p.nickname, connected: false,
          score: 0, correct: 0, wrong: 0, unanswered: 0, totalMs: 0,
          answered: {}, isHost: p.player_id === r.host_player_id,
        }])),
        graceTimers: new Map(),
        finishedAt: 0,
      }
      this.rooms.set(r.code, room)
      this.roomCodes.add(r.code)
      for (const p of parts) this.playerRoom.set(p.player_id, r.code)
      restored++
    }
    if (restored) console.log(`[engine] restored ${restored} open family room(s)`)
  }

  startSweeper() {
    // periodic hygiene: close abandoned lobbies / dead active rooms, every 60s
    if (this._sweeper) return
    this._sweeper = setInterval(() => settle(this.sweep()), 60000)
    if (this._sweeper.unref) this._sweeper.unref()
  }

  async sweep() {
    for (const room of [...this.rooms.values()]) {
      const live = [...room.parts.values()].filter(p => p.connected && !p.abandoned)
      if (room.status === 'lobby' && live.length === 0) {
        const idleMs = now() - (room.lastActivityAt || room.createdAt || now())
        if (idleMs > 10 * 60 * 1000) { await this.closeRoom(room); continue }
      }
      if (room.status === 'active' && live.length === 0) {
        // everyone left mid-game: end the match and persist current standings
        await this.finishRoom(room)
        continue
      }
      if (room.status === 'finished' && now() - (room.finishedAt || 0) > 30 * 60 * 1000) {
        await this.closeRoom(room); continue
      }
    }
  }

  // ---------- socket session ----------
  async register(socket, auth) {
    const playerId = this.isId(auth && auth.playerId) ? auth.playerId : null
    const nickname = this.safeStr(auth && auth.nickname, 24) || 'قهرمان بی‌نام'
    // the face the player picked on the profile screen ("" = hashed default)
    const avatarRaw = this.safeStr(auth && auth.avatar, 32) || ''
    const avatar = /^[a-zA-Z0-9-_]{1,32}$/.test(avatarRaw) ? avatarRaw : ''
    if (!playerId) {
      socket.emit('session:error', { code: 'bad_identity', message: 'شناسه بازیکن معتبر نیست.' })
      return
    }
    // one live session per player: a reconnecting client replaces the old socket
    const prev = this.sessions.get(playerId)
    if (prev && prev.socket !== socket) {
      try { prev.socket.emit('session:replaced', {}) } catch { /* already gone */ }
      try { prev.socket.disconnect(true) } catch { /* already gone */ }
    }
    await DB.upsertPlayer(playerId, nickname, avatar || undefined)
    this.sessions.set(playerId, { socket, playerId, nickname, avatar })
    socket.data.playerId = playerId
    socket.data.nickname = nickname
    socket.join(`player:${playerId}`)

    const resumedMatchId = this.playerMatch.get(playerId) || null
    const resumedRoomCode = this.playerRoom.get(playerId) || null
    socket.emit('session:ok', {
      playerId, nickname,
      stats: await DB.playerStats(playerId),
      serverTime: now(),
      resumedMatchId,
      resumedRoomCode,
    })
    if (resumedMatchId && this.matches.has(resumedMatchId)) {
      this.clearDisconnectGrace(resumedMatchId, playerId, 'match')
      const m = this.matches.get(resumedMatchId)
      const part = m.parts.get(playerId)
      if (part && part.disconnected) {
        part.disconnected = false
        part.abandoned = false
        this.broadcastMatchState(m)
      }
      this.emitMatchState(m, playerId)
    } else if (resumedRoomCode && this.rooms.has(resumedRoomCode)) {
      const room = this.rooms.get(resumedRoomCode)
      const part = room.parts.get(playerId)
      if (part) {
        this.clearDisconnectGrace(room.code, playerId, 'room')
        part.connected = true
        await DB.run('UPDATE room_participants SET connected = 1 WHERE room_id = ? AND player_id = ?', [room.id, playerId])
        this.broadcastRoomState(room)
        this.emitRoomState(room, playerId)
      }
    }
  }

  async unregister(socket) {
    const playerId = socket.data.playerId
    if (!playerId) return
    const s = this.sessions.get(playerId)
    if (s && s.socket !== socket) return // replaced by a newer session
    this.sessions.delete(playerId)

    // matchmaking queue: remove silently
    this.removeFromQueue(playerId)

    // active duel
    const matchId = this.playerMatch.get(playerId)
    if (matchId) {
      const m = this.matches.get(matchId)
      if (m && m.status === 'active') {
        const part = m.parts.get(playerId)
        if (part) {
          part.disconnected = true
          this.broadcastMatchState(m)
          this.emitToPlayer(m.otherOf(playerId), 'duel:opponent_disconnected', { graceMs: DISCONNECT_GRACE })
          const t = setTimeout(() => settle((async () => {
            if (this.disconnected(playerId) && m.status === 'active' && this.playerMatch.get(playerId) === matchId) {
              part.abandoned = true
              // if BOTH players gone -> abort the match entirely
              const others = [...m.parts.keys()].filter(p => p !== playerId)
              if (others.every(p => m.parts.get(p).abandoned)) { await this.abortMatch(m); return }
              // if still in question phase, force reveal so the remaining player isn't stuck
              if (m.phase === 'question') this.forceReveal(m)
              this.broadcastMatchState(m)
            }
          })()), DISCONNECT_GRACE)
          m.graceTimers.set(playerId, t)
        }
      }
    }

    // family room
    const code = this.playerRoom.get(playerId)
    if (code) {
      const room = this.rooms.get(code)
      if (room) {
        const part = room.parts.get(playerId)
        if (part) {
          if (room.status === 'lobby') {
            part.connected = false
            this.broadcastRoomState(room)
            const t = setTimeout(() => settle((async () => {
              if (this.disconnected(playerId) && room.status === 'lobby' && room.parts.has(playerId)) {
                await this.removeRoomParticipant(room, playerId)
              }
            })()), 30000)
            room.graceTimers.set(playerId, t)
          } else if (room.status !== 'finished') {
            part.connected = false
            this.broadcastRoomState(room)
            const t = setTimeout(() => settle((async () => {
              if (this.disconnected(playerId) && room.status !== 'lobby' && room.parts.has(playerId)) {
                part.abandoned = true
                if (room.phase === 'question') this.forceRoomReveal(room)
                this.broadcastRoomState(room)
              }
            })()), DISCONNECT_GRACE)
            room.graceTimers.set(playerId, t)
          }
        }
      }
    }
  }

  clearDisconnectGrace(key, playerId, kind) {
    const holder = kind === 'match' ? this.matches.get(key) : this.rooms.get(key)
    if (holder && holder.graceTimers && holder.graceTimers.has(playerId)) {
      clearTimeout(holder.graceTimers.get(playerId))
      holder.graceTimers.delete(playerId)
    }
  }

  // ---------- matchmaking queue ----------
  async joinQueue(playerId) {
    if (this.playerMatch.has(playerId)) return { ok: false, code: 'in_match', message: 'شما در میانه یک نبرد هستید.' }
    const roomCode = this.playerRoom.get(playerId)
    if (roomCode && this.rooms.has(roomCode)) return { ok: false, code: 'in_room', message: 'برای ورود به صف، ابتدا اتاق خانوادگی را ترک کنید.' }
    if (this.queue.has(playerId)) return { ok: true, code: 'already', message: 'شما در حال حاضر در صف هستید.' }
    if (DB.activeQuestionsCount() < 1) return { ok: false, code: 'no_questions', message: 'فعلاً سؤالی برای نبرد موجود نیست.' }

    const entry = { joinedAt: now(), timer: null, botTimer: null }
    entry.timer = setTimeout(() => {
      if (this.queue.get(playerId) === entry) {
        this.queue.delete(playerId)
        this.emitToPlayer(playerId, 'duel:queue_timeout', {})
      }
    }, QUEUE_TTL)
    // nobody showed up? one of the Shahnameh characters steps into the field
    // (BOT_FALLBACK_MS=0 turns this off and keeps waiting for a real rival)
    if (BOT_FALLBACK_MS > 0) {
      entry.botTimer = setTimeout(() => {
        if (this.queue.get(playerId) === entry) settle(this.startBotDuel(playerId))
      }, BOT_FALLBACK_MS)
      if (entry.botTimer.unref) entry.botTimer.unref()
    }
    this.queue.set(playerId, entry)

    // try to pair immediately (insertion order = fair FIFO)
    const waiting = [...this.queue.keys()]
    if (waiting.length >= 2) {
      const [a, b] = waiting
      this.removeFromQueue(a)
      this.removeFromQueue(b)
      await this.createDuelMatch(a, b)
    }
    return { ok: true, code: 'queued' }
  }

  cancelQueue(playerId) {
    const entry = this.queue.get(playerId)
    if (entry) { clearTimeout(entry.timer); if (entry.botTimer) clearTimeout(entry.botTimer); this.queue.delete(playerId) }
    return { ok: true }
  }
  removeFromQueue(playerId) {
    const entry = this.queue.get(playerId)
    if (entry) { clearTimeout(entry.timer); if (entry.botTimer) clearTimeout(entry.botTimer); this.queue.delete(playerId) }
  }

  /** pair a waiting player with one of our own characters (difficulty = its rating) */
  async startBotDuel(playerId) {
    if (!this.queue.has(playerId)) return null
    if (this.playerMatch.has(playerId)) return null
    if (!this.sessions.get(playerId)) { this.removeFromQueue(playerId); return null }
    let myElo = 1000
    try {
      const st = await DB.playerStats(playerId)
      myElo = st?.elo ?? 1000
    } catch { /* rating is a nicety, never block the match */ }
    const bot = pickBotFor(myElo)
    this.removeFromQueue(playerId)
    return this.createDuelMatch(playerId, bot.playerId, { bot })
  }

  // ---------- duel matches ----------
  async createDuelMatch(pidA, pidB, opts = {}) {
    if (pidA === pidB) return
    const bot = opts.bot || null
    if (bot && bot.playerId !== pidB) return
    const sessA = this.sessions.get(pidA), sessB = this.sessions.get(pidB)
    if (!sessA || (!sessB && !bot)) return // both must be live right now
    const qids = DB.pickQuestionIds(QUESTIONS_PER_MATCH)
    if (!qids.length) {
      for (const p of [pidA, pidB]) this.emitToPlayer(p, 'error', { code: 'no_questions', message: 'فعلاً سؤالی برای نبرد موجود نیست.' })
      return
    }
    const matchId = uid()
    const m = {
      id: matchId,
      bots: new Set(bot ? [bot.playerId] : []),
      kind: 'duel',
      status: 'active',
      players: [pidA, pidB],
      parts: new Map(),
      qids,
      index: -1,
      phase: 'intro',
      phaseEndsAt: now() + INTRO_TIME,
      timer: null,
      startedAt: now(),
      createdAt: now(),
      finishedAt: 0,
      graceTimers: new Map(),
    }
    for (const [pid, sess] of [[pidA, sessA], [pidB, sessB]]) {
      const isBot = m.bots.has(pid)
      m.parts.set(pid, {
        playerId: pid,
        nickname: isBot ? bot.nickname : sess.nickname,
        avatar: isBot ? (bot.avatar || null) : (sess.avatar || null),
        elo: isBot ? bot.elo : null,
        skill: isBot ? skillOf(bot.elo) : null,
        bot: isBot,
        score: 0, correct: 0, wrong: 0, unanswered: 0, totalMs: 0,
        answered: {}, disconnected: false, abandoned: false,
      })
      if (!isBot) this.playerMatch.set(pid, matchId)
    }
    m.otherOf = (pid) => m.players.find(p => p !== pid)
    this.matches.set(matchId, m)

    await DB.run(
      "INSERT INTO matches (id, mode, status, question_ids, question_count) VALUES (?, 'duel', 'active', ?, ?)",
      [matchId, JSON.stringify(qids), qids.length]
    )
    for (const p of [pidA, pidB]) {
      if (m.bots.has(p)) continue // bots have no player row — keep the FKs happy
      await DB.run(
        'INSERT IGNORE INTO match_participants (match_id, player_id, nickname) VALUES (?, ?, ?)',
        [matchId, p, m.parts.get(p).nickname]
      )
    }

    for (const pid of [pidA, pidB]) {
      if (m.bots.has(pid)) continue
      this.emitToPlayer(pid, 'duel:matched', { matchId, serverTime: now() })
      this.emitMatchState(m, pid)
    }
    m.timer = setTimeout(() => settle(this.advanceDuel(m)), INTRO_TIME)
  }

  publicQuestion(q) {
    return { id: q.id, question: q.question, options: q.options, category: q.category, difficulty: q.difficulty }
  }

  duelStateFor(m, pid) {
    const me = m.parts.get(pid)
    const opp = m.parts.get(m.otherOf(pid))
    const base = {
      matchId: m.id, kind: 'duel', status: m.status,
      index: m.index, totalQuestions: m.qids.length,
      phase: m.phase, phaseEndsAt: m.phaseEndsAt, serverTime: now(),
      me: { playerId: pid, nickname: me.nickname, avatar: me.avatar || null, score: me.score, correct: me.correct, wrong: me.wrong, answered: !!me.answered[m.qids[m.index]], connected: !me.disconnected, abandoned: me.abandoned },
      opponent: { playerId: opp.playerId, nickname: opp.nickname, avatar: opp.avatar || null, elo: opp.elo || null, isBot: !!opp.bot, score: opp.score, correct: opp.correct, wrong: opp.wrong, answered: !!opp.answered[m.qids[m.index]], connected: !opp.disconnected, abandoned: opp.abandoned },
    }
    if (m.phase === 'question') {
      const q = DB.getQuestion(m.qids[m.index])
      base.question = this.publicQuestion(q)
      base.myOption = me.answered[q.id] ? me.answered[q.id].option : null
    } else if (m.phase === 'reveal') {
      const qid = m.qids[m.index]
      const q = DB.getQuestion(qid)
      const myAns = me.answered[qid], oppAns = opp.answered[qid]
      base.question = { ...this.publicQuestion(q), correctIndex: DB.correctIndexOf(qid), explanation: q.explanation }
      base.myOption = myAns ? myAns.option : null
      base.opponentOption = oppAns ? oppAns.option : null
      base.myPoints = myAns ? myAns.points : 0
      base.opponentPoints = oppAns ? oppAns.points : 0
    }
    return base
  }

  emitMatchState(m, pid) { this.emitToPlayer(pid, 'duel:state', this.duelStateFor(m, pid)) }
  broadcastMatchState(m) { for (const pid of m.players) { if (!m.bots || !m.bots.has(pid)) this.emitMatchState(m, pid) } }

  async advanceDuel(m) {
    if (!m || m.status !== 'active') return
    if (m.phase === 'intro') {
      m.phase = 'question'; m.index = 0; m.phaseEndsAt = now() + QUESTION_TIME
      this.broadcastMatchState(m)
      this.scheduleBots(m)
      m.timer = setTimeout(() => settle(this.advanceDuel(m)), QUESTION_TIME)
    } else if (m.phase === 'question') {
      this.forceReveal(m)
    } else if (m.phase === 'reveal') {
      // next question or finish
      m.index += 1
      if (m.index >= m.qids.length) { await this.finishDuel(m); return }
      m.phase = 'question'; m.phaseEndsAt = now() + QUESTION_TIME
      this.broadcastMatchState(m)
      this.scheduleBots(m)
      m.timer = setTimeout(() => settle(this.advanceDuel(m)), QUESTION_TIME)
    }
  }

  /** each bot thinks for a moment, then answers — accuracy follows its rating */
  scheduleBots(m) {
    if (!m.bots || !m.bots.size) return
    const qid = m.qids[m.index]
    for (const pid of m.bots) {
      const part = m.parts.get(pid)
      if (!part || part.answered[qid]) continue
      const skill = part.skill ?? 0.5
      const accuracy = Math.min(0.94, 0.3 + skill * 0.62)
      const think = 1800 + Math.random() * (QUESTION_TIME - 3600) * (1.35 - skill)
      const delay = Math.max(900, Math.min(QUESTION_TIME - 700, Math.round(think)))
      const t = setTimeout(() => {
        if (m.status !== 'active' || m.phase !== 'question' || m.qids[m.index] !== qid) return
        const q = DB.getQuestion(qid)
        const optionCount = q?.options?.length || 4
        const correct = DB.correctIndexOf(qid)
        const right = Math.random() < accuracy
        let option = correct
        if (!right) {
          const others = Array.from({ length: optionCount }, (_, i) => i).filter(i => i !== correct)
          option = others[Math.floor(Math.random() * others.length)]
        }
        settle(this.recordDuelAnswer(m, pid, option, { persist: false }))
      }, delay)
      part.botTimers = part.botTimers || []
      part.botTimers.push(t)
      if (t.unref) t.unref()
    }
  }

  forceReveal(m) {
    if (m.phase !== 'question' || m.status !== 'active') return
    clearTimeout(m.timer)
    const qid = m.qids[m.index]
    for (const pid of m.players) {
      const part = m.parts.get(pid)
      if (!part.answered[qid]) {
        part.answered[qid] = { option: null, timeMs: QUESTION_TIME, points: 0, correct: false, timedOut: true }
        part.unanswered += 1
      }
    }
    m.phase = 'reveal'; m.phaseEndsAt = now() + REVEAL_TIME
    this.broadcastMatchState(m)
    m.timer = setTimeout(() => settle(this.advanceDuel(m)), REVEAL_TIME)
  }
  forceRoomReveal(room) {
    if (room.phase !== 'question' || room.status !== 'active') return
    clearTimeout(room.timer)
    const qid = room.qids[room.index]
    for (const part of room.parts.values()) {
      if (!part.answered[qid]) {
        part.answered[qid] = { option: null, timeMs: QUESTION_TIME, points: 0, correct: false, timedOut: true }
        part.unanswered += 1
      }
    }
    room.phase = 'reveal'; room.phaseEndsAt = now() + REVEAL_TIME
    this.broadcastRoomState(room)
    room.timer = setTimeout(() => settle(this.advanceRoom(room)), REVEAL_TIME)
  }

  async submitDuelAnswer(pid, payload) {
    const matchId = this.playerMatch.get(pid)
    if (!matchId) return { ok: false, code: 'no_match', message: 'نبرد فعالی ندارید.' }
    const m = this.matches.get(matchId)
    if (!m || m.status !== 'active') return { ok: false, code: 'no_match', message: 'نبرد فعالی ندارید.' }
    if (payload && payload.matchId && payload.matchId !== matchId) return { ok: false, code: 'no_match', message: 'نبرد فعالی ندارید.' }
    if (m.phase !== 'question') return { ok: false, code: 'not_accepting', message: 'زمان پاسخ به این سؤال به پایان رسیده است.' }
    const qid = m.qids[m.index]
    if (!payload || payload.questionId !== qid) return { ok: false, code: 'wrong_question', message: 'این سؤال مربوط به دور فعلی نیست.' }
    const part = m.parts.get(pid)
    if (!part || part.answered[qid]) return { ok: false, code: 'duplicate', message: 'شما قبلاً به این سؤال پاسخ داده‌اید.' }
    const option = payload.option
    if (!Number.isInteger(option) || option < 0 || option > 3) return { ok: false, code: 'bad_option', message: 'گزینه انتخاب‌شده معتبر نیست.' }
    const elapsed = now() - (m.phaseEndsAt - QUESTION_TIME)
    if (elapsed > QUESTION_TIME + 800) return { ok: false, code: 'late', message: 'پاسخ شما دیر رسید.' }

    return this.recordDuelAnswer(m, pid, option, { persist: true, elapsed })
  }

  /** single place where an answer lands — used by real players and by the bots */
  async recordDuelAnswer(m, pid, option, { persist = false, elapsed = null } = {}) {
    if (!m || m.status !== 'active' || m.phase !== 'question') return { ok: false, code: 'not_accepting' }
    const qid = m.qids[m.index]
    const part = m.parts.get(pid)
    if (!part || part.answered[qid]) return { ok: false, code: 'duplicate' }

    const isCorrect = DB.correctIndexOf(qid) === option
    const remaining = Math.max(0, m.phaseEndsAt - now())
    const points = isCorrect ? 100 + Math.round(SPEED_BONUS * (remaining / QUESTION_TIME)) : 0
    const timeMs = Math.max(0, Math.min(elapsed ?? QUESTION_TIME - remaining, QUESTION_TIME))
    part.answered[qid] = { option, timeMs, points, correct: isCorrect }
    part.score += points
    part.totalMs += timeMs
    if (isCorrect) part.correct += 1; else part.wrong += 1

    if (persist) {
      await DB.run(
        'INSERT IGNORE INTO answers (match_id, player_id, question_id, option_index, correct, points, time_ms) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [m.id, pid, qid, option, isCorrect ? 1 : 0, points, timeMs]
      )
    }

    // broadcast scores to both (opponent only learns that you answered, not what)
    this.broadcastMatchState(m)

    // if everyone alive answered, go to reveal immediately
    const allAnswered = [...m.parts.values()].every(p => p.abandoned || p.answered[qid])
    if (allAnswered) { clearTimeout(m.timer); this.forceReveal(m) }
    return { ok: true, points, correct: isCorrect }
  }

  async finishDuel(m) {
    if (m.status !== 'active') return
    clearTimeout(m.timer)
    for (const part of m.parts.values()) (part.botTimers || []).forEach(clearTimeout)
    m.status = 'finished'; m.phase = 'finished'; m.finishedAt = now()
    const durationMs = m.finishedAt - m.startedAt
    const [pidA, pidB] = m.players
    const a = m.parts.get(pidA), b = m.parts.get(pidB)

    // deterministic tie-break: score -> fewer unanswered (more participation) -> faster total answer time -> draw
    let resultA, resultB, winnerId = null
    if (a.abandoned && b.abandoned) { resultA = resultB = 'abandoned'; }
    else if (a.score > b.score) { resultA = 'win'; resultB = 'loss'; winnerId = pidA }
    else if (b.score > a.score) { resultA = 'loss'; resultB = 'win'; winnerId = pidB }
    else if (a.unanswered !== b.unanswered) {
      if (a.unanswered < b.unanswered) { resultA = 'win'; resultB = 'loss'; winnerId = pidA }
      else { resultA = 'loss'; resultB = 'win'; winnerId = pidB }
    } else if (a.totalMs !== b.totalMs) {
      if (a.totalMs < b.totalMs) { resultA = 'win'; resultB = 'loss'; winnerId = pidA }
      else { resultA = 'loss'; resultB = 'win'; winnerId = pidB }
    } else { resultA = 'draw'; resultB = 'draw' }

    // Elo + stats (server-side, transactional)
    const stA = await DB.playerStats(pidA), stB = await DB.playerStats(pidB)
    const eloA = stA?.elo ?? a.elo ?? 1000, eloB = stB?.elo ?? b.elo ?? 1000
    const expectedA = 1 / (1 + 10 ** ((eloB - eloA) / 400))
    const sA = resultA === 'win' ? 1 : resultA === 'draw' ? 0.5 : 0
    const newEloA = Math.round(eloA + ELO_K * (sA - expectedA))
    const newEloB = Math.round(eloB + ELO_K * ((1 - sA) - (1 - expectedA)))

    await DB.withTransaction(async (tx) => {
      await tx.run("UPDATE matches SET status = 'finished', winner_id = ?, duration_ms = ?, finished_at = CURRENT_TIMESTAMP WHERE id = ?", [winnerId, durationMs, m.id])
      for (const [pid, part, result] of [[pidA, a, resultA], [pidB, b, resultB]]) {
        if (m.bots.has(pid)) continue
        await tx.run(
          'UPDATE match_participants SET score = ?, correct = ?, wrong = ?, unanswered = ?, total_answer_ms = ?, result = ? WHERE match_id = ? AND player_id = ?',
          [part.score, part.correct, part.wrong, part.unanswered, part.totalMs, result, m.id, pid]
        )
      }
      for (const [pid, part, result, newElo] of [[pidA, a, resultA, newEloA], [pidB, b, resultB, newEloB]]) {
        if (m.bots.has(pid)) continue
        await tx.run(
          `UPDATE players SET elo = ?, wins = wins + ?, losses = losses + ?, draws = draws + ?,
             matches = matches + 1, total_points = total_points + ?, correct_answers = correct_answers + ?,
             total_answers = total_answers + ?, last_seen = CURRENT_TIMESTAMP
           WHERE id = ?`,
          [newElo, result === 'win' ? 1 : 0, result === 'loss' ? 1 : 0, result === 'draw' ? 1 : 0,
            part.score, part.correct, part.correct + part.wrong, pid]
        )
      }
    })

    // clean up active mapping but keep match object briefly for result screens / rematch
    for (const pid of m.players) this.playerMatch.delete(pid)
    this.rematch.set(m.id, new Set())

    // fresh stats + ranks after the write, so both clients see consistent numbers
    const post = new Map()
    for (const pid of m.players) {
      if (m.bots.has(pid)) continue
      post.set(pid, { stats: await DB.playerStats(pid), rank: await this.rankOf(pid) })
    }

    const payloadFor = (pid) => {
      const part = m.parts.get(pid), other = m.parts.get(m.otherOf(pid))
      const stats = post.get(pid).stats
      const myResult = pid === pidA ? resultA : resultB
      return {
        matchId: m.id, durationMs,
        winnerId,
        me: {
          playerId: pid, nickname: part.nickname, avatar: part.avatar || null, score: part.score, correct: part.correct,
          wrong: part.wrong, unanswered: part.unanswered, result: myResult,
          elo: stats?.elo ?? 1000, eloDelta: (stats?.elo ?? 1000) - (pid === pidA ? eloA : eloB),
        },
        opponent: { playerId: m.otherOf(pid), nickname: other.nickname, avatar: other.avatar || null, isBot: !!other.bot, score: other.score, correct: other.correct, wrong: other.wrong, unanswered: other.unanswered },
        myResult,
        newLeaderboardRank: post.get(pid).rank,
        shareUrl: process.env.PUBLIC_BASE_URL || null,
      }
    }
    for (const pid of [pidA, pidB]) {
      if (m.bots.has(pid)) continue
      this.emitToPlayer(pid, 'duel:finished', payloadFor(pid))
    }

    const timer = setTimeout(() => {
      this.matches.delete(m.id); this.rematch.delete(m.id); m.graceTimers.forEach(clearTimeout)
    }, 180000)
    if (timer.unref) timer.unref()
  }

  async abortMatch(m) {
    if (m.status !== 'active') return
    clearTimeout(m.timer)
    for (const part of m.parts.values()) (part.botTimers || []).forEach(clearTimeout)
    m.status = 'aborted'; m.phase = 'aborted'
    await DB.run("UPDATE matches SET status = 'aborted', finished_at = CURRENT_TIMESTAMP WHERE id = ?", [m.id])
    for (const pid of m.players) {
      this.playerMatch.delete(pid)
      this.emitToPlayer(pid, 'duel:aborted', { message: 'نبرد به دلیل قطع‌شدن اتصال بازیکنان لغو شد.' })
    }
    const timer = setTimeout(() => this.matches.delete(m.id), 60000)
    if (timer.unref) timer.unref()
  }

  async requestRematch(pid) {
    const matchId = this.playerMatch.get(pid)
    let m = null
    if (matchId) m = this.matches.get(matchId)
    if (!m) {
      // maybe the finished match is still cached under its own id
      for (const mm of this.matches.values()) {
        if (mm.players.includes(pid) && mm.status === 'finished') { m = mm; break }
      }
    }
    if (!m) return { ok: false, code: 'no_match', message: 'برای مسابقه دوباره، ابتدا نبرد را به پایان برسانید.' }
    if (m.status === 'active') return { ok: false, code: 'in_progress', message: 'نبرد فعلی هنوز تمام نشده است.' }
    const other = m.otherOf(pid)
    if (m.bots && m.bots.has(other)) {
      const p = m.parts.get(other)
      this.playerMatch.delete(pid)
      this.matches.delete(m.id)
      await this.createDuelMatch(pid, other, { bot: { playerId: other, nickname: p.nickname, avatar: p.avatar, elo: p.elo } })
      return { ok: true, code: 'started' }
    }
    if (this.disconnected(other)) return { ok: false, code: 'opponent_gone', message: 'حریف آنلاین نیست. از صفحه خانه، نبرد تازه‌ای آغاز کنید.' }
    const set = this.rematch.get(m.id) || new Set()
    if (set.has(pid)) return { ok: true, code: 'already_requested' }
    set.add(pid); this.rematch.set(m.id, set)
    if (set.has(other)) {
      // both want it -> fresh match
      set.clear()
      if (!this.disconnected(pid) && !this.disconnected(other)) await this.createDuelMatch(pid, other)
    } else {
      this.emitToPlayer(other, 'duel:rematch_request', { from: m.parts.get(pid).nickname, matchId: m.id })
    }
    return { ok: true, code: 'requested' }
  }

  async rankOf(pid) {
    const me = await DB.playerStats(pid)
    if (!me || me.matches === 0) return null
    const rows = await DB.query(
      `SELECT COUNT(*) AS c FROM players WHERE matches > 0 AND
         (elo > ? OR (elo = ? AND wins > ?) OR (elo = ? AND wins = ? AND total_points > ?))`,
      [me.elo, me.elo, me.wins, me.elo, me.wins, me.totalPoints]
    )
    return (rows[0] ? rows[0].c : 0) + 1
  }

  // ---------- family rooms ----------
  async createRoom(hostPid, nickname) {
    if (this.playerMatch.has(hostPid)) return { ok: false, code: 'in_match', message: 'شما در میانه یک نبرد هستید.' }
    const existing = this.playerRoom.get(hostPid)
    if (existing && this.rooms.has(existing)) {
      const prev = this.rooms.get(existing)
      if (prev.status !== 'closed') {
        if (prev.hostId === hostPid) {
          // dead room (nobody connected / everyone abandoned) -> auto-close and free the host
          const anyoneLive = [...prev.parts.values()].some(p => p.connected && !p.abandoned)
          if (anyoneLive) return { ok: false, code: 'already_hosting', message: 'شما یک اتاق فعال دارید.', roomCode: existing }
          await this.closeRoom(prev)
        } else {
          await this.removeRoomParticipant(prev, hostPid) // auto-leave previous lobby when creating a new room
        }
      }
    }
    if (DB.activeQuestionsCount() < 1) return { ok: false, code: 'no_questions', message: 'فعلاً سؤالی برای بازی موجود نیست.' }
    const code = genCode(this.roomCodes)
    const roomId = uid()
    const room = {
      id: roomId, code, hostId: hostPid, status: 'lobby',
      qids: null, index: -1, phase: 'lobby', phaseEndsAt: 0, timer: null,
      createdAt: now(), finishedAt: 0, parts: new Map(), graceTimers: new Map(),
    }
    room.parts.set(hostPid, {
      playerId: hostPid, nickname, connected: true, score: 0, correct: 0, wrong: 0, unanswered: 0, totalMs: 0, answered: {}, isHost: true, abandoned: false,
    })
    this.rooms.set(code, room); this.roomCodes.add(code); this.playerRoom.set(hostPid, code)
    await DB.run('INSERT INTO family_rooms (id, code, host_player_id) VALUES (?, ?, ?)', [roomId, code, hostPid])
    await DB.run('INSERT INTO room_participants (room_id, player_id, nickname, is_host) VALUES (?, ?, ?, 1)', [roomId, hostPid, nickname])
    this.emitRoomState(room, hostPid)
    return { ok: true, code }
  }

  async joinRoom(pid, nickname, code) {
    const clean = this.safeStr(code, 6)?.toUpperCase()
    if (!clean || !/^[A-Z0-9]{6}$/.test(clean)) return { ok: false, code: 'bad_code', message: 'کد اتاق باید ۶ نویسه باشد.' }
    if (this.playerMatch.has(pid)) return { ok: false, code: 'in_match', message: 'شما در میانه یک نبرد هستید.' }
    const room = this.rooms.get(clean)
    if (!room || room.status === 'closed') return { ok: false, code: 'not_found', message: 'اتاقی با این کد پیدا نشد. کد را دوباره بررسی کنید.' }
    // newcomers only enter lobbies; existing participants may reconnect to a running game
    if (room.status !== 'lobby' && !room.parts.has(pid)) {
      return { ok: false, code: 'started', message: 'بازی این اتاق آغاز شده و امکان ورود نیست.' }
    }

    const current = this.playerRoom.get(pid)
    if (current && current !== clean && this.rooms.has(current)) await this.removeRoomParticipant(this.rooms.get(current), pid)

    let part = room.parts.get(pid)
    if (part) {
      part.connected = true; part.abandoned = false
      await DB.run('UPDATE room_participants SET connected = 1 WHERE room_id = ? AND player_id = ?', [room.id, pid])
    } else {
      if (room.parts.size >= MAX_ROOM_PLAYERS) return { ok: false, code: 'full', message: `اتاق پر است (حداکثر ${MAX_ROOM_PLAYERS} نفر).` }
      part = { playerId: pid, nickname, connected: true, score: 0, correct: 0, wrong: 0, unanswered: 0, totalMs: 0, answered: {}, isHost: false, abandoned: false }
      room.parts.set(pid, part)
      await DB.run('INSERT INTO room_participants (room_id, player_id, nickname) VALUES (?, ?, ?)', [room.id, pid, nickname])
    }
    this.playerRoom.set(pid, clean)
    this.broadcastRoomState(room)
    this.emitRoomState(room, pid)
    return { ok: true, code: clean }
  }

  async leaveRoom(pid, notify = true) {
    const code = this.playerRoom.get(pid)
    if (!code) return { ok: false, code: 'not_in_room' }
    const room = this.rooms.get(code)
    this.playerRoom.delete(pid)
    if (!room) return { ok: true }
    const wasHost = room.hostId === pid
    if (room.status === 'lobby') {
      await this.removeRoomParticipant(room, pid)
    } else if (room.status !== 'finished') {
      const part = room.parts.get(pid)
      if (part) {
        part.connected = false; part.abandoned = true
        await DB.run('UPDATE room_participants SET connected = 0 WHERE room_id = ? AND player_id = ?', [room.id, pid])
        if (room.phase === 'question') this.forceRoomReveal(room)
        this.broadcastRoomState(room)
      }
    }
    if (notify) this.emitToPlayer(pid, 'room:left', {})
    return { ok: true, wasHost }
  }

  async removeRoomParticipant(room, pid) {
    room.parts.delete(pid)
    room.graceTimers.has(pid) && clearTimeout(room.graceTimers.get(pid)) && room.graceTimers.delete(pid)
    await DB.run('DELETE FROM room_participants WHERE room_id = ? AND player_id = ?', [room.id, pid])
    this.playerRoom.delete(pid)
    if (room.hostId === pid) {
      const nextHost = [...room.parts.values()].find(p => p.connected)
      if (nextHost) {
        room.hostId = nextHost.playerId; nextHost.isHost = true
        await DB.run('UPDATE family_rooms SET host_player_id = ? WHERE id = ?', [nextHost.playerId, room.id])
        await DB.run('UPDATE room_participants SET is_host = 1 WHERE room_id = ? AND player_id = ?', [room.id, nextHost.playerId])
      } else {
        await this.closeRoom(room)
        return
      }
    }
    if (room.parts.size === 0) { await this.closeRoom(room); return }
    this.broadcastRoomState(room)
  }

  async closeRoom(room) {
    room.status = 'closed'
    clearTimeout(room.timer)
    await DB.run("UPDATE family_rooms SET status = 'closed', finished_at = CURRENT_TIMESTAMP WHERE id = ?", [room.id])
    for (const pid of room.parts.keys()) {
      if (this.playerRoom.get(pid) === room.code) this.playerRoom.delete(pid)
      this.emitToPlayer(pid, 'room:closed', { message: 'اتاق خانوادگی بسته شد.' })
    }
    this.rooms.delete(room.code); this.roomCodes.delete(room.code)
  }

  roomStateFor(room, pid) {
    const me = room.parts.get(pid)
    const participants = [...room.parts.values()].map(p => ({
      playerId: p.playerId, nickname: p.nickname, connected: p.connected, isHost: p.playerId === room.hostId,
      score: p.score, correct: p.correct, wrong: p.wrong, answered: room.phase === 'question' ? !!p.answered[room.qids?.[room.index]] : undefined,
      abandoned: p.abandoned,
    }))
      .sort((a, b) => b.score - a.score || (a.unanswered || 0) - (b.unanswered || 0) || a.nickname.localeCompare(b.nickname, 'fa'))
    const base = {
      roomId: room.id, code: room.code, hostId: room.hostId, status: room.status,
      phase: room.phase, index: room.index, totalQuestions: room.qids ? room.qids.length : QUESTIONS_PER_MATCH,
      phaseEndsAt: room.phaseEndsAt, serverTime: now(),
      minPlayers: MIN_ROOM_PLAYERS, maxPlayers: MAX_ROOM_PLAYERS,
      participants,
      me: me ? { playerId: pid, nickname: me.nickname, score: me.score, correct: me.correct, isHost: pid === room.hostId, connected: me.connected } : null,
    }
    if ((room.phase === 'question' || room.phase === 'reveal') && me) {
      const qid = room.qids[room.index]
      const q = DB.getQuestion(qid)
      if (room.phase === 'question') {
        base.question = this.publicQuestion(q)
        base.myOption = me.answered[qid] ? me.answered[qid].option : null
      } else {
        base.question = { ...this.publicQuestion(q), correctIndex: DB.correctIndexOf(qid), explanation: q.explanation }
        base.myOption = me.answered[qid] ? me.answered[qid].option : null
        base.myPoints = me.answered[qid] ? me.answered[qid].points : 0
      }
    }
    if (room.status === 'finished') {
      base.results = [...room.parts.values()]
        .sort((a, b) => b.score - a.score || a.correct - b.correct)
        .map((p, i) => ({ rank: i + 1, playerId: p.playerId, nickname: p.nickname, score: p.score, correct: p.correct, wrong: p.wrong, unanswered: p.unanswered }))
    }
    return base
  }
  emitRoomState(room, pid) { this.emitToPlayer(pid, 'room:state', this.roomStateFor(room, pid)) }
  broadcastRoomState(room) {
    for (const pid of room.parts.keys()) this.emitRoomState(room, pid)
    // also push to lobby watcher sockets (players on the join screen previewing the code)
    this.io.to(`watch:${room.code}`).emit('room:state', this.roomStateFor(room, null) || null)
  }

  async startRoom(hostPid) {
    const code = this.playerRoom.get(hostPid)
    const room = code && this.rooms.get(code)
    if (!room) return { ok: false, code: 'not_in_room', message: 'شما در اتاقی نیستید.' }
    if (room.hostId !== hostPid) return { ok: false, code: 'not_host', message: 'فقط میزبان می‌تواند بازی را شروع کند.' }
    if (room.status !== 'lobby') return { ok: false, code: 'started', message: 'بازی این اتاق آغاز شده است.' }
    const connectedCount = [...room.parts.values()].filter(p => p.connected).length
    if (connectedCount < MIN_ROOM_PLAYERS) return { ok: false, code: 'not_enough', message: `حداقل ${MIN_ROOM_PLAYERS} نفر لازم است.` }
    const qids = DB.pickQuestionIds(QUESTIONS_PER_MATCH)
    if (!qids.length) return { ok: false, code: 'no_questions', message: 'فعلاً سؤالی برای بازی موجود نیست.' }
    room.qids = qids; room.status = 'active'; room.phase = 'intro'; room.index = -1
    room.startedAt = now(); room.phaseEndsAt = now() + INTRO_TIME
    await DB.run('UPDATE family_rooms SET status = ?, question_ids = ?, question_count = ? WHERE id = ?',
      ['active', JSON.stringify(qids), qids.length, room.id])
    // reset live stats
    for (const part of room.parts.values()) {
      part.score = 0; part.correct = 0; part.wrong = 0; part.unanswered = 0; part.totalMs = 0; part.answered = {}
      part.abandoned = !part.connected
    }
    this.broadcastRoomState(room)
    room.timer = setTimeout(() => settle(this.advanceRoom(room)), INTRO_TIME)
    return { ok: true }
  }

  async advanceRoom(room) {
    if (!room || room.status !== 'active') return
    if (room.phase === 'intro') {
      room.phase = 'question'; room.index = 0; room.phaseEndsAt = now() + QUESTION_TIME
      this.broadcastRoomState(room)
      room.timer = setTimeout(() => settle(this.advanceRoom(room)), QUESTION_TIME)
    } else if (room.phase === 'question') {
      this.forceRoomReveal(room)
    } else if (room.phase === 'reveal') {
      room.index += 1
      if (room.index >= room.qids.length) { await this.finishRoom(room); return }
      room.phase = 'question'; room.phaseEndsAt = now() + QUESTION_TIME
      this.broadcastRoomState(room)
      room.timer = setTimeout(() => settle(this.advanceRoom(room)), QUESTION_TIME)
    }
  }

  async submitRoomAnswer(pid, payload) {
    const code = this.playerRoom.get(pid)
    const room = code && this.rooms.get(code)
    if (!room || room.status !== 'active') return { ok: false, code: 'no_room', message: 'بازی فعالی وجود ندارد.' }
    const part = room.parts.get(pid)
    if (!part || part.abandoned) return { ok: false, code: 'no_room', message: 'شما در این بازی شرکت‌کننده فعال نیستید.' }
    if (room.phase !== 'question') return { ok: false, code: 'not_accepting', message: 'زمان پاسخ به این سؤال به پایان رسیده است.' }
    const qid = room.qids[room.index]
    if (!payload || payload.questionId !== qid) return { ok: false, code: 'wrong_question', message: 'این سؤال مربوط به دور فعلی نیست.' }
    if (part.answered[qid]) return { ok: false, code: 'duplicate', message: 'شما قبلاً به این سؤال پاسخ داده‌اید.' }
    const option = payload.option
    if (!Number.isInteger(option) || option < 0 || option > 3) return { ok: false, code: 'bad_option', message: 'گزینه انتخاب‌شده معتبر نیست.' }
    const elapsed = now() - (room.phaseEndsAt - QUESTION_TIME)
    if (elapsed > QUESTION_TIME + 800) return { ok: false, code: 'late', message: 'پاسخ شما دیر رسید.' }

    const isCorrect = DB.correctIndexOf(qid) === option
    const remaining = Math.max(0, room.phaseEndsAt - now())
    const points = isCorrect ? 100 + Math.round(SPEED_BONUS * (remaining / QUESTION_TIME)) : 0
    const timeMs = Math.max(0, Math.min(elapsed, QUESTION_TIME))
    part.answered[qid] = { option, timeMs, points, correct: isCorrect }
    part.score += points; part.totalMs += timeMs
    if (isCorrect) part.correct += 1; else part.wrong += 1

    this.broadcastRoomState(room)
    const allAnswered = [...room.parts.values()].every(p => p.abandoned || p.answered[qid])
    if (allAnswered) { clearTimeout(room.timer); this.forceRoomReveal(room) }
    return { ok: true }
  }

  async finishRoom(room) {
    clearTimeout(room.timer)
    room.status = 'finished'; room.phase = 'finished'; room.finishedAt = now()
    const ranked = [...room.parts.values()]
      .sort((a, b) => b.score - a.score || b.correct - a.correct || a.totalMs - b.totalMs)
    await DB.run("UPDATE family_rooms SET status = 'finished', finished_at = CURRENT_TIMESTAMP WHERE id = ?", [room.id])
    await DB.withTransaction(async (tx) => {
      for (let i = 0; i < ranked.length; i++) {
        const p = ranked[i]
        await tx.run(
          'INSERT INTO room_results (room_id, room_code, player_id, nickname, score, correct, rank_position) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [room.id, room.code, p.playerId, p.nickname, p.score, p.correct, i + 1]
        )
        await tx.run(
          'UPDATE room_participants SET score = ?, correct = ?, wrong = ?, unanswered = ? WHERE room_id = ? AND player_id = ?',
          [p.score, p.correct, p.wrong, p.unanswered, room.id, p.playerId]
        )
      }
    })
    this.broadcastRoomState(room)
  }

  async restartRoom(hostPid) {
    const code = this.playerRoom.get(hostPid)
    const room = code && this.rooms.get(code)
    if (!room) return { ok: false, code: 'not_in_room', message: 'شما در اتاقی نیستید.' }
    if (room.hostId !== hostPid) return { ok: false, code: 'not_host', message: 'فقط میزبان می‌تواند بازی را دوباره شروع کند.' }
    if (room.status !== 'finished') return { ok: false, code: 'not_finished', message: 'بازی هنوز تمام نشده است.' }
    room.status = 'lobby'; room.phase = 'lobby'; room.qids = null; room.index = -1
    await DB.run("UPDATE family_rooms SET status = 'lobby', question_ids = NULL WHERE id = ?", [room.id])
    await DB.withTransaction(async (tx) => {
      await tx.run('DELETE FROM room_participants WHERE room_id = ?', [room.id])
      for (const part of room.parts.values()) {
        part.score = 0; part.correct = 0; part.wrong = 0; part.unanswered = 0; part.answered = {}
        await tx.run(
          'INSERT INTO room_participants (room_id, player_id, nickname, connected, is_host) VALUES (?, ?, ?, ?, ?)',
          [room.id, part.playerId, part.nickname, part.connected ? 1 : 0, part.playerId === room.hostId ? 1 : 0]
        )
      }
    })
    this.broadcastRoomState(room)
    return { ok: true }
  }

  watchRoom(socket, code) {
    const clean = this.safeStr(code, 6)?.toUpperCase()
    if (!clean) return { ok: false, code: 'bad_code' }
    socket.join(`watch:${clean}`)
    const room = this.rooms.get(clean)
    if (room) socket.emit('room:state', this.roomStateFor(room, null))
    return { ok: true, exists: !!room }
  }

  // ---------- socket wiring ----------
  bind() {
    this.io.on('connection', (socket) => {
      const handle = (event, fn) => {
        socket.on(event, async (payload, ack) => {
          const cb = typeof ack === 'function' ? ack : (typeof payload === 'function' ? payload : null)
          const data = payload && typeof payload !== 'function' ? payload : {}
          try {
            const r = await fn(data)
            if (cb) cb(r)
          } catch (err) {
            console.error(`[socket] ${event} failed:`, err && err.message ? err.message : err)
            if (cb) cb({ ok: false, code: 'server_error', message: 'خطای غیرمنتظره در سرور رخ داد.' })
          }
        })
      }

      socket.on('session:register', async (auth, ack) => {
        try {
          await this.register(socket, auth || {})
          if (typeof ack === 'function') ack({ ok: true })
        } catch (err) {
          console.error('[socket] session:register failed:', err && err.message ? err.message : err)
          if (typeof ack === 'function') ack({ ok: false })
        }
      })

      handle('duel:queue:join', () => this.joinQueue(socket.data.playerId))
      handle('duel:queue:cancel', () => this.cancelQueue(socket.data.playerId))
      handle('duel:answer', (p) => this.submitDuelAnswer(socket.data.playerId, p || {}))
      handle('duel:rematch', () => this.requestRematch(socket.data.playerId))
      handle('room:create', () => this.createRoom(socket.data.playerId, socket.data.nickname || 'میزبان'))
      handle('room:join', (p) => this.joinRoom(socket.data.playerId, socket.data.nickname || 'قهرمان', p && p.code))
      handle('room:leave', () => this.leaveRoom(socket.data.playerId))
      handle('room:start', () => this.startRoom(socket.data.playerId))
      handle('room:restart', () => this.restartRoom(socket.data.playerId))
      handle('room:answer', (p) => this.submitRoomAnswer(socket.data.playerId, p || {}))
      handle('room:watch', (p) => this.watchRoom(socket, p && p.code))

      socket.on('disconnect', () => settle(this.unregister(socket)))
    })
  }
}

module.exports = { Engine }
