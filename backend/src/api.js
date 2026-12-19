// backend/src/api.js — REST endpoints (all game actions flow through Socket.IO)
const DB = require('./db')
const { QUESTIONS_PER_MATCH, QUESTION_TIME, REVEAL_TIME, INTRO_TIME, SPEED_BONUS, MAX_ROOM_PLAYERS, MIN_ROOM_PLAYERS } = require('./constants')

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
const isPlayerId = v => typeof v === 'string' && /^[a-zA-Z0-9-_]{8,64}$/.test(v)
// avatar ids are the preset slugs from the frontend picker (thinker, friend, …)
const isAvatarId = v => typeof v === 'string' && /^[a-zA-Z0-9-_]{1,32}$/.test(v)

/** wraps an async route handler so rejections reach the Express error middleware */
const ah = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

function createApi(app, engine) {
  // ---- session / identity ----
  // The phone is the real account: same phone on any device → ONE player row
  // with ONE nickname (see DB.resolveAccount). `rename` is set only by the
  // profile screen — everywhere else the stored nickname always wins.
  app.post('/api/session', ah(async (req, res) => {
    const { playerId, nickname, avatar, phone, rename, firstName, lastName } = req.body || {}
    if (!isPlayerId(playerId)) {
      return res.status(400).json({ ok: false, error: 'شناسه بازیکن معتبر نیست.' })
    }
    const ph = phone ? normalizePhone(phone) : ''
    if (phone && !validPhone(ph)) {
      return res.status(400).json({ ok: false, error: 'شماره موبایل معتبر نیست. شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.' })
    }
    const result = await DB.resolveAccount({
      playerId,
      nickname: typeof nickname === 'string' ? nickname : '',
      avatar: isAvatarId(avatar) ? avatar : undefined,
      phone: ph,
      rename: rename === true,
      busy: pid => engine.playerMatch.has(pid) || engine.playerRoom.has(pid),
    })
    // the signup form asks for one name; keep it as first_name too so the admin
    // export can show «نام» and «نام خانوادگی» as separate columns
    const fn = typeof firstName === 'string' ? firstName.trim().slice(0, 32) : ''
    const ln = typeof lastName === 'string' ? lastName.trim().slice(0, 32) : ''
    if ((fn || ln) && result.player && result.player.id) {
      try {
        await DB.query(
          "UPDATE players SET first_name = IF(? = '', first_name, ?), last_name = IF(? = '', last_name, ?) WHERE id = ?",
          [fn, fn, ln, ln, result.player.id]
        )
      } catch { /* the name is cosmetic — never fail the login for it */ }
    }
    res.json({ ok: true, player: result.player, adopted: result.adopted, deferred: result.deferred })
  }))

  // ---- account lookup (login flow): does this phone already have a player? ----
  // Read-only on purpose: the OTP provider is still the demo one, so this must
  // leak nothing beyond the public display name. When a real SMS gateway lands,
  // move this lookup behind the verified-OTP check.
  app.get('/api/account', ah(async (req, res) => {
    const ph = normalizePhone(req.query.phone || '')
    if (!validPhone(ph)) {
      return res.status(400).json({ ok: false, error: 'شماره موبایل معتبر نیست. شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.' })
    }
    const rows = await DB.query(
      'SELECT id, nickname, avatar FROM players WHERE phone = ? ORDER BY last_seen DESC LIMIT 1',
      [ph]
    )
    const p = rows[0] || null
    res.json({ ok: true, exists: Boolean(p), player: p ? { id: p.id, nickname: p.nickname, avatar: p.avatar } : null })
  }))

  // ---- global duel leaderboard ----
  app.get('/api/leaderboard', ah(async (req, res) => {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const size = Math.min(100, Math.max(1, parseInt(req.query.size, 10) || PAGE_SIZE))
    const totalRows = await DB.query('SELECT COUNT(*) AS c FROM players WHERE matches > 0')
    const total = totalRows[0] ? totalRows[0].c : 0
    const entries = await DB.query(
      `SELECT id, nickname, avatar, elo, wins, losses, draws, matches,
              total_points AS totalPoints,
              ROUND(100.0 * wins / matches) AS winRate,
              correct_answers AS correctAnswers
       FROM players WHERE matches > 0
       ORDER BY elo DESC, wins DESC, total_points DESC
       LIMIT ? OFFSET ?`,
      [size, (page - 1) * size]
    )
    let me = null
    const pid = String(req.headers['x-player-id'] || req.query.playerId || '')
    if (isPlayerId(pid)) {
      const stats = await DB.playerStats(pid)
      if (stats && stats.matches > 0) {
        const betterRows = await DB.query(
          `SELECT COUNT(*) AS c FROM players WHERE matches > 0 AND
             (elo > ? OR (elo = ? AND wins > ?) OR (elo = ? AND wins = ? AND total_points > ?))`,
          [stats.elo, stats.elo, stats.wins, stats.elo, stats.wins, stats.totalPoints]
        )
        me = { ...stats, rank: (betterRows[0] ? betterRows[0].c : 0) + 1 }
      }
    }
    res.json({ ok: true, entries, total, page, pageSize: size, me })
  }))

  // ---- family room public info (for invite links) ----
  app.get('/api/room/:code', ah(async (req, res) => {
    const code = String(req.params.code || '').toUpperCase()
    const rooms = await DB.query('SELECT id, code, status, created_at FROM family_rooms WHERE code = ?', [code])
    const room = rooms[0]
    if (!room || room.status === 'closed') return res.json({ ok: true, exists: false })
    const counts = await DB.query('SELECT COUNT(*) AS c FROM room_participants WHERE room_id = ?', [room.id])
    res.json({ ok: true, exists: true, open: room.status === 'lobby', participants: counts[0] ? counts[0].c : 0 })
  }))

  // ---- leads (parent phone) ----
  app.post('/api/leads', ah(async (req, res) => {
    const { phone, consent, nickname } = req.body || {}
    const norm = normalizePhone(phone)
    if (!validPhone(norm)) {
      return res.status(400).json({ ok: false, error: 'شماره موبایل معتبر نیست. شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.' })
    }
    const nick = typeof nickname === 'string' ? nickname.trim().slice(0, 24) : ''
    const existing = await DB.query('SELECT id FROM leads WHERE phone = ?', [norm])
    if (existing.length) {
      // duplicate: treat as success (idempotent) but report duplicate
      return res.json({ ok: true, duplicate: true, stored: true, message: 'این شماره قبلاً برای دریافت کارنامه ثبت شده است.' })
    }
    await DB.run(
      'INSERT INTO leads (phone, consent, player_nickname, source) VALUES (?, ?, ?, ?)',
      [norm, consent === true ? 1 : 0, nick, 'result-screen']
    )
    res.json({ ok: true, duplicate: false, stored: true, message: 'کارنامه قهرمانی برای شما ثبت شد.' })
  }))

  // ---- game meta (for client countdown/scoring display parity) ----
  app.get('/api/meta', (_req, res) => {
    res.json({
      ok: true,
      game: 'هفت‌خوان یلدا',
      version: process.env.APP_VERSION || '2.1.0',
      questionTimeMs: QUESTION_TIME, speedBonus: SPEED_BONUS, questionsPerMatch: QUESTIONS_PER_MATCH,
      revealTimeMs: REVEAL_TIME, introTimeMs: INTRO_TIME,
      maxRoomPlayers: MAX_ROOM_PLAYERS, minRoomPlayers: MIN_ROOM_PLAYERS,
      activeQuestions: DB.activeQuestionsCount(),
      publicBaseUrl: process.env.PUBLIC_BASE_URL || null,
    })
  })

  // ---- admin: questions CRUD + stats ----
  app.get('/api/admin/questions', requireAdmin, ah(async (_req, res) => {
    const rows = await DB.query('SELECT * FROM questions ORDER BY id')
    res.json({ ok: true, questions: rows.map(r => ({ ...r, options: safeJson(r.options) })) })
  }))

  app.put('/api/admin/questions/:id', requireAdmin, ah(async (req, res) => {
    const { id } = req.params
    const q = req.body || {}
    const existing = await DB.query('SELECT id FROM questions WHERE id = ?', [id])
    if (!existing.length) return res.status(404).json({ ok: false, error: 'سؤال پیدا نشد.' })
    const options = Array.isArray(q.options) ? q.options.map(String).slice(0, 4) : null
    if (options && options.length !== 4) return res.status(400).json({ ok: false, error: 'باید دقیقاً ۴ گزینه باشد.' })
    if (q.correctAnswer !== undefined && q.correctAnswer !== null &&
        (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3)) {
      return res.status(400).json({ ok: false, error: 'پاسخ درست باید عددی بین ۰ تا ۳ باشد.' })
    }
    await DB.run(
      `UPDATE questions SET
         question = COALESCE(?, question),
         options = COALESCE(?, options),
         correct_answer = COALESCE(?, correct_answer),
         explanation = COALESCE(?, explanation),
         category = COALESCE(?, category),
         difficulty = COALESCE(?, difficulty),
         source_url = COALESCE(?, source_url),
         active = COALESCE(?, active),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [
        q.question ?? null,
        options ? JSON.stringify(options) : null,
        q.correctAnswer ?? null,
        q.explanation ?? null,
        q.category ?? null,
        ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : null,
        typeof q.sourceUrl === 'string' ? q.sourceUrl.trim().slice(0, 512) : null,
        typeof q.active === 'boolean' ? (q.active ? 1 : 0) : null,
        id,
      ]
    )
    await DB.reloadQuestions()
    res.json({ ok: true })
  }))

  app.post('/api/admin/questions', requireAdmin, ah(async (req, res) => {
    const q = req.body || {}
    if (!q.id || typeof q.id !== 'string') return res.status(400).json({ ok: false, error: 'شناسه سؤال لازم است.' })
    const dup = await DB.query('SELECT id FROM questions WHERE id = ?', [q.id])
    if (dup.length) return res.status(409).json({ ok: false, error: 'این شناسه قبلاً وجود دارد.' })
    if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) return res.status(400).json({ ok: false, error: 'سؤال و ۴ گزینه لازم است.' })
    if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) return res.status(400).json({ ok: false, error: 'پاسخ درست معتبر نیست.' })
    await DB.run(
      `INSERT INTO questions (id, question, options, correct_answer, explanation, category, difficulty, source_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        q.id.slice(0, 24),
        String(q.question).slice(0, 300),
        JSON.stringify(q.options.map(String)),
        q.correctAnswer,
        String(q.explanation || '').slice(0, 400),
        String(q.category || 'عمومی').slice(0, 40),
        ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'easy',
        typeof q.sourceUrl === 'string' && q.sourceUrl.trim() ? q.sourceUrl.trim().slice(0, 512) : null,
      ]
    )
    await DB.reloadQuestions()
    res.json({ ok: true })
  }))

  app.delete('/api/admin/questions/:id', requireAdmin, ah(async (req, res) => {
    const r = await DB.run('DELETE FROM questions WHERE id = ?', [req.params.id])
    if (!r.affectedRows) return res.status(404).json({ ok: false, error: 'سؤال پیدا نشد.' })
    await DB.reloadQuestions()
    res.json({ ok: true })
  }))

  // ---- admin: the sign-up list (phone + name), ordered like the leaderboard ----
  // GET /api/admin/accounts?token=…&limit=500&format=csv
  // Order = the leaderboard order (players who actually played first, then elo,
  // wins, points), so the exported sheet and the تالار قهرمانان always agree.
  app.get('/api/admin/accounts', requireAdmin, ah(async (req, res) => {
    const limit = Math.min(5000, Math.max(1, parseInt(req.query.limit, 10) || 1000))
    const rows = await DB.query(
      `SELECT p.id, p.phone,
              p.first_name  AS firstName,
              p.last_name   AS lastName,
              p.nickname    AS nickname,
              p.elo, p.wins, p.losses, p.draws, p.matches,
              p.total_points AS points,
              ROUND(100 * p.wins / GREATEST(p.matches, 1)) AS winRate,
              p.correct_answers AS correctAnswers,
              p.created_at AS createdAt,
              p.last_seen  AS lastSeen
       FROM players p
       ORDER BY (p.matches > 0) DESC, p.elo DESC, p.wins DESC, p.total_points DESC, p.created_at ASC
       LIMIT ?`,
      [limit]
    )
    const accounts = rows.map((r, i) => ({
      rank: i + 1,
      phone: r.phone || '',
      firstName: r.firstName || r.nickname || '',
      lastName: r.lastName || '',
      nickname: r.nickname || '',
      elo: r.elo ?? 1000,
      points: r.points ?? 0,
      wins: r.wins ?? 0,
      losses: r.losses ?? 0,
      draws: r.draws ?? 0,
      matches: r.matches ?? 0,
      winRate: r.winRate ?? 0,
      correctAnswers: r.correctAnswers ?? 0,
      createdAt: r.createdAt,
      lastSeen: r.lastSeen,
    }))

    if (String(req.query.format || '').toLowerCase() === 'csv') {
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`
      const head = ['rank', 'phone', 'firstName', 'lastName', 'nickname', 'elo', 'points', 'wins', 'losses', 'matches', 'winRate', 'createdAt', 'lastSeen']
      const lines = [head.join(',')]
      for (const a of accounts) lines.push(head.map(k => esc(a[k])).join(','))
      // BOM so Excel opens the Persian names correctly
      res.setHeader('Content-Type', 'text/csv; charset=utf-8')
      res.setHeader('Content-Disposition', 'attachment; filename="yalda-accounts.csv"')
      return res.send('\uFEFF' + lines.join('\n'))
    }

    res.json({ ok: true, count: accounts.length, order: 'leaderboard', accounts })
  }))

  app.get('/api/admin/stats', requireAdmin, ah(async (_req, res) => {
    const one = async (sql, params = []) => {
      const rows = await DB.query(sql, params)
      return rows[0] ? rows[0].c : 0
    }
    const players = await one('SELECT COUNT(*) AS c FROM players')
    const matches = await one('SELECT COUNT(*) AS c FROM matches')
    const finished = await one("SELECT COUNT(*) AS c FROM matches WHERE status = 'finished'")
    const rooms = await one('SELECT COUNT(*) AS c FROM family_rooms')
    const leads = await one('SELECT COUNT(*) AS c FROM leads')
    const recentLeads = await DB.query(
      'SELECT id, phone, consent, player_nickname, created_at FROM leads ORDER BY id DESC LIMIT 50'
    )
    const recentMatches = await DB.query(
      'SELECT id, status, created_at, finished_at, winner_id FROM matches ORDER BY created_at DESC LIMIT 30'
    )
    const topPlayers = await DB.query(
      `SELECT nickname, phone, elo, wins, losses, draws, matches, total_points AS totalPoints
       FROM players WHERE matches > 0 ORDER BY elo DESC LIMIT 15`
    )
    const qStats = await DB.query(
      'SELECT category, COUNT(*) AS c FROM questions WHERE active = 1 GROUP BY category ORDER BY c DESC'
    )
    res.json({ ok: true, counts: { players, matches, finishedMatches: finished, rooms, leads }, recentLeads, recentMatches, topPlayers, qStats })
  }))

  // ---- admin: reset all gameplay data (players, matches, results) ----
  // Keeps questions and leads. Useful to clean test data or start a new campaign.
  app.delete('/api/admin/players', requireAdmin, ah(async (_req, res) => {
    for (const m of engine.matches.values()) {
      if (m.timer) clearTimeout(m.timer)
      if (m.graceTimers) for (const t of m.graceTimers.values()) clearTimeout(t)
    }
    for (const r of engine.rooms.values()) { if (r.timer) clearTimeout(r.timer) }
    for (const q of engine.queue.values()) { if (q.timer) clearTimeout(q.timer) }
    engine.queue.clear(); engine.matches.clear(); engine.rooms.clear()
    engine.playerMatch.clear(); engine.playerRoom.clear(); engine.rematch.clear()
    const counts = await DB.withTransaction(async (tx) => {
      const out = {}
      out.roomResults = (await tx.run('DELETE FROM room_results')).affectedRows
      out.answers = (await tx.run('DELETE FROM answers')).affectedRows
      out.matchParticipants = (await tx.run('DELETE FROM match_participants')).affectedRows
      out.matches = (await tx.run('DELETE FROM matches')).affectedRows
      out.roomParticipants = (await tx.run('DELETE FROM room_participants')).affectedRows
      out.familyRooms = (await tx.run('DELETE FROM family_rooms')).affectedRows
      out.players = (await tx.run('DELETE FROM players')).affectedRows
      return out
    })
    res.json({ ok: true, deleted: counts })
  }))

  // ---- health ----
  app.get('/api/health', ah(async (_req, res) => {
    let db = 'up'
    try { await DB.ping() } catch { db = 'down' }
    res.status(db === 'up' ? 200 : 503).json({
      ok: db === 'up',
      game: 'هفت‌خوان یلدا',
      db,
      uptime: process.uptime(),
      questions: DB.activeQuestionsCount(),
      sessions: engine.sessions.size,
      queue: engine.queue.size,
      matches: engine.matches.size,
      rooms: engine.rooms.size,
    })
  }))
}

function safeJson(raw) {
  try { return JSON.parse(raw) } catch { return [] }
}

module.exports = { createApi, requireAdmin, normalizePhone, validPhone, PAGE_SIZE }
