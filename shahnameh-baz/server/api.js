// server/api.js — REST endpoints (all game actions flow through Socket.IO)
const { db, playerStats, activeQuestionsCount } = require('./db')
const { QUESTIONS_PER_MATCH, QUESTION_TIME, SPEED_BONUS } = require('./constants')

const faToEn = s => String(s || '')
  .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
  .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

function normalizePhone(raw) {
  let p = faToEn(raw).replace(/[\s-()]/g, '')
  if (p.startsWith('+98')) p = '0' + p.slice(3)
  else if (p.startsWith('0098')) p = '0' + p.slice(4)
  else if (p.startsWith('98') && p.length === 12) p = '0' + p.slice(2)
  else if (p.startsWith('9') && p.length === 10) p = '0' + p
  return p
}
function validPhone(p) { return /^09\d{9}$/.test(p) }

function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN || ''
  if (!expected) return res.status(503).json({ ok: false, error: 'ADMIN_TOKEN تنظیم نشده است؛ پنل مدیر در دسترس نیست.' })
  const got = String(req.headers['x-admin-token'] || req.query.token || '')
  if (got !== expected) return res.status(401).json({ ok: false, error: 'توکن مدیر معتبر نیست.' })
  next()
}

const PAGE_SIZE = 20

function createApi(app, engine) {
  // ---- session / identity ----
  app.post('/api/session', (req, res) => {
    const { playerId, nickname } = req.body || {}
    if (typeof playerId !== 'string' || !/^[a-zA-Z0-9-_]{8,64}$/.test(playerId)) {
      return res.status(400).json({ ok: false, error: 'شناسه بازیکن معتبر نیست.' })
    }
    let nick = typeof nickname === 'string' ? nickname.trim().replace(/\s+/g, ' ').slice(0, 24) : ''
    if (!nick) nick = 'قهرمان بی‌نام'
    db.prepare(`INSERT INTO players (id, nickname) VALUES (?, ?)
      ON CONFLICT(id) DO UPDATE SET nickname = excluded.nickname, last_seen = datetime('now')`).run(playerId, nick)
    res.json({ ok: true, player: playerStats(playerId) })
  })

  // ---- global duel leaderboard ----
  app.get('/api/leaderboard', (req, res) => {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const size = Math.min(100, Math.max(1, parseInt(req.query.size, 10) || PAGE_SIZE))
    const total = db.prepare('SELECT COUNT(*) AS c FROM players WHERE matches > 0').get().c
    const entries = db.prepare(`SELECT id, nickname, elo, wins, losses, draws, matches, total_points AS totalPoints,
      ROUND(100.0 * wins / matches) AS winRate, correct_answers AS correctAnswers
      FROM players WHERE matches > 0
      ORDER BY elo DESC, wins DESC, total_points DESC LIMIT ? OFFSET ?`).all(size, (page - 1) * size)
    let me = null
    const pid = String(req.headers['x-player-id'] || req.query.playerId || '')
    if (pid && /^[a-zA-Z0-9-_]{8,64}$/.test(pid)) {
      const stats = playerStats(pid)
      if (stats && stats.matches > 0) {
        const better = db.prepare(`SELECT COUNT(*) AS c FROM players WHERE matches > 0 AND
          (elo > ? OR (elo = ? AND wins > ?) OR (elo = ? AND wins = ? AND total_points > ?))`)
          .get(stats.elo, stats.elo, stats.wins, stats.elo, stats.wins, stats.totalPoints).c
        me = { ...stats, rank: better + 1 }
      }
    }
    res.json({ ok: true, entries, total, page, pageSize: size, me })
  })

  // ---- family room public info (for invite links) ----
  app.get('/api/room/:code', (req, res) => {
    const code = String(req.params.code || '').toUpperCase()
    const room = db.prepare(`SELECT code, status, created_at FROM family_rooms WHERE code = ?`).get(code)
    if (!room || room.status === 'closed') return res.json({ ok: true, exists: false })
    const count = db.prepare('SELECT COUNT(*) AS c FROM room_participants WHERE room_id = (SELECT id FROM family_rooms WHERE code = ?)').get(code).c
    res.json({ ok: true, exists: true, open: room.status === 'lobby', participants: count })
  })

  // ---- leads (parent phone) ----
  app.post('/api/leads', (req, res) => {
    const { phone, consent, nickname } = req.body || {}
    const norm = normalizePhone(phone)
    if (!validPhone(norm)) {
      return res.status(400).json({ ok: false, error: 'شماره موبایل معتبر نیست. شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.' })
    }
    const nick = typeof nickname === 'string' ? nickname.trim().slice(0, 24) : ''
    const existing = db.prepare('SELECT id, created_at FROM leads WHERE phone = ?').get(norm)
    if (existing) {
      // duplicate: treat as success (idempotent) but report duplicate
      return res.json({ ok: true, duplicate: true, stored: true, message: 'این شماره قبلاً برای دریافت کارنامه ثبت شده است.' })
    }
    db.prepare('INSERT INTO leads (phone, consent, player_nickname, source) VALUES (?, ?, ?, ?)')
      .run(norm, consent === true ? 1 : 0, nick, 'result-screen')
    res.json({ ok: true, duplicate: false, stored: true, message: 'کارنامه قهرمانی برای شما ثبت شد.' })
  })

  // ---- game meta (for client countdown/scoring display parity) ----
  app.get('/api/meta', (_req, res) => {
    res.json({
      ok: true,
      questionTimeMs: QUESTION_TIME, speedBonus: SPEED_BONUS, questionsPerMatch: QUESTIONS_PER_MATCH,
      maxRoomPlayers: 10, minRoomPlayers: 2,
      activeQuestions: activeQuestionsCount(),
      publicBaseUrl: process.env.PUBLIC_BASE_URL || null,
    })
  })

  // ---- admin: questions CRUD + stats ----
  app.get('/api/admin/questions', requireAdmin, (_req, res) => {
    const rows = db.prepare('SELECT * FROM questions ORDER BY id').all()
    res.json({ ok: true, questions: rows.map(r => ({ ...r, options: JSON.parse(r.options) })) })
  })
  app.put('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const { id } = req.params
    const q = req.body || {}
    const existing = db.prepare('SELECT id FROM questions WHERE id = ?').get(id)
    if (!existing) return res.status(404).json({ ok: false, error: 'سؤال پیدا نشد.' })
    const options = Array.isArray(q.options) ? q.options.map(String).slice(0, 4) : null
    if (options && options.length !== 4) return res.status(400).json({ ok: false, error: 'باید دقیقاً ۴ گزینه باشد.' })
    if (q.correctAnswer !== undefined && (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3)) {
      return res.status(400).json({ ok: false, error: 'پاسخ درست باید عددی بین ۰ تا ۳ باشد.' })
    }
    db.prepare(`UPDATE questions SET
      question = COALESCE(?, question),
      options = COALESCE(?, options),
      correct_answer = COALESCE(?, correct_answer),
      explanation = COALESCE(?, explanation),
      category = COALESCE(?, category),
      difficulty = COALESCE(?, difficulty),
      active = COALESCE(?, active),
      updated_at = datetime('now') WHERE id = ?`)
      .run(q.question ?? null, options ? JSON.stringify(options) : null,
        q.correctAnswer ?? null, q.explanation ?? null, q.category ?? null,
        ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : null,
        typeof q.active === 'boolean' ? (q.active ? 1 : 0) : null, id)
    res.json({ ok: true })
  })
  app.post('/api/admin/questions', requireAdmin, (req, res) => {
    const q = req.body || {}
    if (!q.id || typeof q.id !== 'string') return res.status(400).json({ ok: false, error: 'شناسه سؤال لازم است.' })
    if (db.prepare('SELECT id FROM questions WHERE id = ?').get(q.id)) return res.status(409).json({ ok: false, error: 'این شناسه قبلاً وجود دارد.' })
    if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) return res.status(400).json({ ok: false, error: 'سؤال و ۴ گزینه لازم است.' })
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) return res.status(400).json({ ok: false, error: 'پاسخ درست معتبر نیست.' })
    db.prepare(`INSERT INTO questions (id, question, options, correct_answer, explanation, category, difficulty)
      VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .run(q.id.slice(0, 24), String(q.question).slice(0, 300), JSON.stringify(q.options.map(String)),
        q.correctAnswer, String(q.explanation || '').slice(0, 400),
        String(q.category || 'عمومی').slice(0, 40), ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'easy')
    res.json({ ok: true })
  })
  app.delete('/api/admin/questions/:id', requireAdmin, (req, res) => {
    const r = db.prepare('DELETE FROM questions WHERE id = ?').run(req.params.id)
    if (!r.changes) return res.status(404).json({ ok: false, error: 'سؤال پیدا نشد.' })
    res.json({ ok: true })
  })
  app.get('/api/admin/stats', requireAdmin, (_req, res) => {
    const players = db.prepare('SELECT COUNT(*) AS c FROM players').get().c
    const matches = db.prepare('SELECT COUNT(*) AS c FROM matches').get().c
    const finished = db.prepare("SELECT COUNT(*) AS c FROM matches WHERE status='finished'").get().c
    const rooms = db.prepare('SELECT COUNT(*) AS c FROM family_rooms').get().c
    const leads = db.prepare('SELECT COUNT(*) AS c FROM leads').get().c
    const recentLeads = db.prepare('SELECT id, phone, consent, player_nickname, created_at FROM leads ORDER BY id DESC LIMIT 50').all()
    const recentMatches = db.prepare(`SELECT id, status, created_at, finished_at, winner_id FROM matches ORDER BY created_at DESC LIMIT 30`).all()
    const topPlayers = db.prepare(`SELECT nickname, elo, wins, losses, draws, matches, total_points AS totalPoints FROM players WHERE matches > 0 ORDER BY elo DESC LIMIT 15`).all()
    const qStats = db.prepare(`SELECT category, COUNT(*) AS c FROM questions WHERE active = 1 GROUP BY category ORDER BY c DESC`).all()
    res.json({ ok: true, counts: { players, matches, finishedMatches: finished, rooms, leads }, recentLeads, recentMatches, topPlayers, qStats })
  })

  // ---- admin: reset all gameplay data (players, matches, results) ----
  // Keeps questions and leads. Useful to clean test data or start a new campaign.
  app.delete('/api/admin/players', requireAdmin, (_req, res) => {
    for (const m of engine.matches.values()) {
      if (m.timer) clearTimeout(m.timer)
      if (m.graceTimers) for (const t of m.graceTimers.values()) clearTimeout(t)
    }
    for (const r of engine.rooms.values()) { if (r.timer) clearTimeout(r.timer) }
    for (const q of engine.queue.values()) { if (q.timer) clearTimeout(q.timer) }
    engine.queue.clear(); engine.matches.clear(); engine.rooms.clear()
    engine.playerMatch.clear(); engine.playerRoom.clear(); engine.rematch.clear()
    const counts = db.transaction(() => ({
      roomResults: db.prepare('DELETE FROM room_results').run().changes,
      answers: db.prepare('DELETE FROM answers').run().changes,
      matchParticipants: db.prepare('DELETE FROM match_participants').run().changes,
      matches: db.prepare('DELETE FROM matches').run().changes,
      roomParticipants: db.prepare('DELETE FROM room_participants').run().changes,
      familyRooms: db.prepare('DELETE FROM family_rooms').run().changes,
      players: db.prepare('DELETE FROM players').run().changes,
    }))()
    res.json({ ok: true, deleted: counts })
  })

  // ---- health ----
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, uptime: process.uptime(), questions: activeQuestionsCount(), sessions: engine.sessions.size, queue: engine.queue.size, matches: engine.matches.size, rooms: engine.rooms.size })
  })
}

module.exports = { createApi, requireAdmin, normalizePhone, validPhone, PAGE_SIZE }
