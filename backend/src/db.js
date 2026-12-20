// backend/src/db.js — MySQL (mysql2/promise) persistence layer
//
// Design notes:
//  * All game data lives in MySQL. The realtime engine keeps its hot state in
//    memory (queue, live matches/rooms) and writes through to MySQL.
//  * Question bank is small and read on every state broadcast, so it is cached
//    in memory (synchronous reads) and reloaded after any admin write.
//  * `dateStrings: true` keeps DATETIME values as 'YYYY-MM-DD HH:MM:SS' strings
//    (same shape SQLite used to return) and `decimalNumbers: true` turns
//    DECIMAL aggregates (win rate) into plain numbers.

const fs = require('fs')
const path = require('path')
const mysql = require('mysql2/promise')

const SCHEMA_FILE = path.join(__dirname, '..', 'db', 'schema.sql')
const SEED_FILE = path.join(__dirname, '..', 'db', 'questions.json')

const CFG = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'yalda',
  password: process.env.DB_PASSWORD || 'yalda',
  database: process.env.DB_NAME || 'yalda',
  connectionLimit: Math.max(1, parseInt(process.env.DB_POOL_SIZE || '10', 10)),
}

// MySQL 8 defaults to the `caching_sha2_password` plugin. When the connection is
// not encrypted the driver must ask the server for its RSA public key to hash the
// password, and MySQL rejects that unless the client opts in explicitly:
//   Error: PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED …
// Local and docker-compose setups talk over loopback/private network, so we allow
// it by default. Set DB_ALLOW_PUBLIC_KEY=false to keep the stricter behaviour, or
// DB_SSL=true to encrypt (recommended for a managed/remote database).
const USE_SSL = String(process.env.DB_SSL || '').toLowerCase() === 'true'

const CONN_OPTS = {
  host: CFG.host,
  port: CFG.port,
  user: CFG.user,
  password: CFG.password,
  charset: 'utf8mb4',
  dateStrings: true,
  decimalNumbers: true,
  supportBigNumbers: true,
  bigNumberStrings: false,
  allowPublicKeyRetrieval: String(process.env.DB_ALLOW_PUBLIC_KEY || 'true').toLowerCase() !== 'false',
  connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT_MS || '10000', 10),
  ...(USE_SSL
    ? { ssl: { rejectUnauthorized: String(process.env.DB_SSL_VERIFY || 'true').toLowerCase() !== 'false' } }
    : {}),
}

let pool = null

// ---------- question cache (synchronous reads) ----------
/** @type {Map<string, {id:string,question:string,options:string[],correctAnswer:number,explanation:string,category:string,difficulty:string,sourceUrl:string|null,active:number}>} */
let questionCache = new Map()
let activeQuestionIds = []

function rowToQuestion(r) {
  let options = []
  try { options = JSON.parse(r.options) } catch { options = [] }
  return {
    id: r.id,
    question: r.question,
    options,
    correctAnswer: r.correct_answer,
    explanation: r.explanation || '',
    category: r.category,
    difficulty: r.difficulty,
    sourceUrl: r.source_url || null,
    active: r.active,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }
}

async function reloadQuestions() {
  const [rows] = await pool.query(
    'SELECT id, question, options, correct_answer, explanation, category, difficulty, source_url, active, created_at, updated_at FROM questions'
  )
  const next = new Map()
  const active = []
  for (const r of rows) {
    const q = rowToQuestion(r)
    next.set(q.id, q)
    if (q.active) active.push(q.id)
  }
  questionCache = next
  activeQuestionIds = active
  return { total: next.size, active: active.length }
}

// ---------- low level helpers ----------
async function query(sql, params = []) {
  const [rows] = await pool.query(sql, params)
  return rows
}

/** INSERT/UPDATE/DELETE → { affectedRows, insertId } */
async function run(sql, params = []) {
  const [result] = await pool.query(sql, params)
  return result
}

async function withTransaction(fn) {
  const conn = await pool.getConnection()
  const tx = {
    query: async (sql, params = []) => (await conn.query(sql, params))[0],
    run: async (sql, params = []) => (await conn.query(sql, params))[0],
  }
  try {
    await conn.beginTransaction()
    const out = await fn(tx)
    await conn.commit()
    return out
  } catch (err) {
    try { await conn.rollback() } catch { /* connection already gone */ }
    throw err
  } finally {
    conn.release()
  }
}

async function ping() {
  await pool.query('SELECT 1')
  return true
}

// ---------- schema + seed ----------
async function ensureDatabase() {
  // The database itself may not exist yet (fresh docker volume / new host).
  const conn = await mysql.createConnection({ ...CONN_OPTS })
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${CFG.database.replace(/`/g, '')}\` ` +
      'CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    )
  } catch (err) {
    // No CREATE privilege: fine as long as the database already exists.
    if (err.code !== 'ER_DBACCESS_DENIED_ERROR' && err.code !== 'ER_ACCESS_DENIED_ERROR') throw err
    console.warn(`[db] cannot create database "${CFG.database}" (${err.code}) — assuming it exists`)
  } finally {
    await conn.end().catch(() => {})
  }
}

async function applySchema() {
  const sql = fs.readFileSync(SCHEMA_FILE, 'utf8')
  const conn = await mysql.createConnection({ ...CONN_OPTS, database: CFG.database, multipleStatements: true })
  try {
    await conn.query(sql)
  } finally {
    await conn.end().catch(() => {})
  }
}

/** idempotent column migrations for databases created before this change */
async function migrateColumns() {
  const hasColumn = async (table, column) => {
    const rows = await query(
      `SELECT COUNT(*) AS c FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
      [CFG.database, table, column]
    )
    return rows[0] ? rows[0].c > 0 : false
  }
  // players.avatar — the face the player picked on the profile screen, so the
  // leaderboard shows the chosen character instead of the hashed default
  if (!(await hasColumn('players', 'avatar'))) {
    await run("ALTER TABLE players ADD COLUMN avatar VARCHAR(32) NOT NULL DEFAULT '' AFTER nickname")
    console.log('[db] migrated: players.avatar column added')
  }
  // questions.source_url — the verified source page (Ganjoor/Wikipedia) for each
  // question, shown to the content manager in /admin so a wrong answer can be
  // checked against the Shahnameh text directly
  if (!(await hasColumn('questions', 'source_url'))) {
    await run('ALTER TABLE questions ADD COLUMN source_url VARCHAR(512) NULL AFTER difficulty')
    console.log('[db] migrated: questions.source_url column added')
  }
  // players.phone — the account key: the same phone on any device is ONE player
  // with ONE nickname in the leaderboard (see resolveAccount)
  if (!(await hasColumn('players', 'phone'))) {
    await run('ALTER TABLE players ADD COLUMN phone VARCHAR(16) NULL AFTER nickname')
    try {
      await run('ALTER TABLE players ADD KEY idx_players_phone (phone)')
    } catch (err) {
      if (err.code !== 'ER_DUP_KEYNAME') throw err
    }
    console.log('[db] migrated: players.phone column added')
  }
  // players.first_name / last_name — the signup name kept next to the nickname so
  // the admin export has a real «نام» و «نام خانوادگی» column
  if (!(await hasColumn('players', 'first_name'))) {
    await run("ALTER TABLE players ADD COLUMN first_name VARCHAR(32) NOT NULL DEFAULT '' AFTER phone")
    console.log('[db] migrated: players.first_name column added')
  }
  if (!(await hasColumn('players', 'last_name'))) {
    await run("ALTER TABLE players ADD COLUMN last_name VARCHAR(32) NOT NULL DEFAULT '' AFTER first_name")
    console.log('[db] migrated: players.last_name column added')
  }
  // ضحاک حذف شد: پرسش‌هایش می‌مانند (بخشی از شاهنامه‌اند) ولی زیر دستهٔ «فریدون» می‌روند
  try {
    const moved = await run("UPDATE questions SET category = 'فریدون' WHERE category = 'ضحاک'")
    if (moved && moved.affectedRows) console.log('[db] migrated: questions category ضحاک → فریدون')
  } catch { /* questions table may be empty on a fresh install */ }
}

async function seedQuestions() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS c FROM questions')
  if (row.c > 0) return 0
  const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'))
  const list = Array.isArray(seed) ? seed : seed.questions || []
  if (!list.length) return 0
  await withTransaction(async (tx) => {
    for (const q of list) {
      await tx.run(
        `INSERT IGNORE INTO questions (id, question, options, correct_answer, explanation, category, difficulty, source_url, active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [q.id, q.question, JSON.stringify(q.options), q.correctAnswer, q.explanation || '', q.category || 'عمومی', q.difficulty || 'easy', typeof q.sourceUrl === 'string' ? q.sourceUrl.slice(0, 512) : null]
      )
    }
  })
  console.log(`[db] seeded ${list.length} questions`)
  return list.length
}

/** One-time import of the user's 150-question bank; normal restarts won't overwrite admin edits. */
async function importQuestionBankV1() {
  const migration = 'question-bank-150-v1'
  await run(`CREATE TABLE IF NOT EXISTS app_migrations (
    name VARCHAR(120) NOT NULL PRIMARY KEY,
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`)
  const applied = await query('SELECT name FROM app_migrations WHERE name = ? LIMIT 1', [migration])
  if (applied.length) return 0
  const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'))
  const list = Array.isArray(seed) ? seed : seed.questions || []
  if (!list.length) return 0
  await withTransaction(async tx => {
    await tx.run('UPDATE questions SET active = 0')
    for (const q of list) {
      await tx.run(
        `INSERT INTO questions (id, question, options, correct_answer, explanation, category, difficulty, source_url, active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE question = VALUES(question), options = VALUES(options),
           correct_answer = VALUES(correct_answer), explanation = VALUES(explanation),
           category = VALUES(category), difficulty = VALUES(difficulty), source_url = VALUES(source_url), active = 1`,
        [q.id, q.question, JSON.stringify(q.options), q.correctAnswer, q.explanation || '', q.category || 'عمومی', q.difficulty || 'easy', typeof q.sourceUrl === 'string' ? q.sourceUrl.slice(0, 512) : null]
      )
    }
    await tx.run('INSERT INTO app_migrations (name) VALUES (?)', [migration])
  })
  console.log(`[db] imported user question bank: ${list.length} active questions`)
  return list.length
}

/**
 * Connect, make sure the schema exists, seed the question bank and warm the cache.
 * Throws when MySQL is unreachable so the caller can retry.
 */
async function init() {
  await ensureDatabase()
  pool = mysql.createPool({ ...CONN_OPTS, database: CFG.database, waitForConnections: true, queueLimit: 0 })
  await applySchema()
  await migrateColumns()
  const seeded = await seedQuestions()
  const imported = await importQuestionBankV1()
  const cache = await reloadQuestions()
  console.log(`[db] MySQL ready — ${CFG.user}@${CFG.host}:${CFG.port}/${CFG.database} (${cache.active}/${cache.total} active questions${seeded ? `, ${seeded} seeded` : ''}${imported ? `, ${imported} imported` : ''})`)
  return cache
}

async function close() {
  if (pool) { const p = pool; pool = null; await p.end().catch(() => {}) }
}

// ---------- sync question accessors (served from cache) ----------
function pickQuestionIds(n) {
  const list = activeQuestionIds.slice()
  const take = Math.min(n, list.length)
  for (let i = 0; i < take; i++) {
    const j = i + Math.floor(Math.random() * (list.length - i))
    const tmp = list[i]; list[i] = list[j]; list[j] = tmp
  }
  return list.slice(0, take)
}
function getQuestion(id) { return questionCache.get(id) || null }
function correctIndexOf(id) {
  const q = questionCache.get(id)
  return q ? q.correctAnswer : -1
}
function activeQuestionsCount() { return activeQuestionIds.length }

// ---------- players ----------
async function upsertPlayer(id, nickname, avatar) {
  const hasAvatar = typeof avatar === 'string' && avatar.length > 0
  await run(
    `INSERT INTO players (id, nickname, avatar) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       nickname = VALUES(nickname),
       avatar = ${hasAvatar ? 'VALUES(avatar)' : 'avatar'},
       last_seen = CURRENT_TIMESTAMP`,
    [id, nickname, hasAvatar ? avatar : '']
  )
}

// names the server hands out itself — they never count as a real nickname
const PLACEHOLDER_NAMES = ['قهرمان بی‌نام', 'قهرمان بی نام', 'مهمان', 'مهمانِ میدان']
const isPlaceholderName = s => PLACEHOLDER_NAMES.includes(String(s || '').trim())

/**
 * Account resolution for POST /api/session.
 *
 * The phone is the real account: the same phone on any device must end up as
 * ONE player row with ONE nickname, so a returning player is never asked for a
 * name again and the leaderboard never shows the same person twice.
 *
 *  - phone already bound to another row → that row is the account: fold this
 *    device's guest stats into it, delete the guest row and hand the canonical
 *    player back so the client re-keys its local identity (adopted: true).
 *  - otherwise → upsert this row and bind the phone when given.
 *
 * `rename` marks an intentional name change (profile screen); without it the
 * nickname already stored for the account always wins, so a stale client can
 * not silently rename the account.
 * `busy(playerId)` reports a live match/room: in that case the stats merge is
 * deferred to the next sync so the running match can still write its result.
 */
async function resolveAccount({ playerId, nickname = '', avatar, phone = '', rename = false, busy = null }) {
  const nick = String(nickname || '').trim().replace(/\s+/g, ' ').slice(0, 24)
  const hasAvatar = typeof avatar === 'string' && avatar.length > 0
  const ph = String(phone || '').trim()

  const mine = (await query('SELECT * FROM players WHERE id = ?', [playerId]))[0] || null
  const byPhone = ph
    ? (await query('SELECT * FROM players WHERE phone = ? AND id <> ? ORDER BY last_seen DESC LIMIT 1', [ph, playerId]))[0] || null
    : null

  // ---- the phone already belongs to another row → that row is the account ----
  if (byPhone) {
    const merged = Boolean(mine && !(typeof busy === 'function' && busy(playerId)))
    if (merged) {
      // fold this device's guest stats into the account (Elo keeps the better rating)
      await run(
        `UPDATE players SET
           wins = wins + ?, losses = losses + ?, draws = draws + ?,
           matches = matches + ?, total_points = total_points + ?,
           correct_answers = correct_answers + ?, total_answers = total_answers + ?,
           elo = GREATEST(elo, ?)
         WHERE id = ?`,
        [mine.wins, mine.losses, mine.draws, mine.matches, mine.total_points, mine.correct_answers, mine.total_answers, mine.elo, byPhone.id]
      )
      await run('DELETE FROM players WHERE id = ?', [playerId])
    }
    const incomingNamed = nick && !isPlaceholderName(nick)
    const storedNamed = !isPlaceholderName(byPhone.nickname)
    const finalNick = (rename && incomingNamed) || (!storedNamed && incomingNamed)
      ? nick
      : byPhone.nickname
    await run(
      'UPDATE players SET nickname = ?, avatar = ?, last_seen = CURRENT_TIMESTAMP WHERE id = ?',
      [finalNick, hasAvatar ? avatar : byPhone.avatar, byPhone.id]
    )
    return { player: await playerStats(byPhone.id), adopted: true, deferred: !merged }
  }

  // ---- no conflicting account: upsert this row and bind the phone ----
  const storedNamed = Boolean(mine && !isPlaceholderName(mine.nickname))
  const incomingNamed = nick && !isPlaceholderName(nick)
  const finalNick = (rename && incomingNamed) || (!storedNamed && incomingNamed)
    ? nick
    : (mine ? mine.nickname : (nick || 'قهرمان بی‌نام'))
  await run(
    `INSERT INTO players (id, nickname, phone, avatar) VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       nickname = VALUES(nickname),
       phone = ${ph ? 'VALUES(phone)' : 'phone'},
       avatar = ${hasAvatar ? 'VALUES(avatar)' : 'avatar'},
       last_seen = CURRENT_TIMESTAMP`,
    [playerId, finalNick, ph || null, hasAvatar ? avatar : '']
  )
  return { player: await playerStats(playerId), adopted: false, deferred: false }
}

async function playerStats(id) {
  const rows = await query(
    `SELECT id, nickname, avatar, elo, wins, losses, draws, matches,
            total_points AS totalPoints, correct_answers AS correctAnswers, total_answers AS totalAnswers
     FROM players WHERE id = ?`,
    [id]
  )
  return rows[0] || null
}

module.exports = {
  CFG,
  init,
  close,
  ping,
  query,
  run,
  withTransaction,
  reloadQuestions,
  // sync (cache-backed)
  pickQuestionIds,
  getQuestion,
  correctIndexOf,
  activeQuestionsCount,
  // players
  upsertPlayer,
  resolveAccount,
  playerStats,
}
