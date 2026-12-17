// server/db.js — SQLite persistence layer (better-sqlite3)
const path = require('path')
const fs = require('fs')
const Database = require('better-sqlite3')
const seed = require('../data/questions.json')

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'yalda.db')
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })

const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  nickname TEXT NOT NULL,
  elo INTEGER NOT NULL DEFAULT 1000,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  draws INTEGER NOT NULL DEFAULT 0,
  matches INTEGER NOT NULL DEFAULT 0,
  total_points INTEGER NOT NULL DEFAULT 0,
  correct_answers INTEGER NOT NULL DEFAULT 0,
  total_answers INTEGER NOT NULL DEFAULT 0,
  last_seen TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_players_leaderboard ON players(elo DESC, wins DESC, total_points DESC);

CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  options TEXT NOT NULL,          -- JSON array of 4 strings
  correct_answer INTEGER NOT NULL,
  explanation TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'عمومی',
  difficulty TEXT NOT NULL DEFAULT 'easy',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS matches (
  id TEXT PRIMARY KEY,
  mode TEXT NOT NULL DEFAULT 'duel',
  status TEXT NOT NULL DEFAULT 'active',   -- active | finished | aborted
  question_ids TEXT NOT NULL,              -- JSON array
  question_count INTEGER NOT NULL,
  winner_id TEXT,
  duration_ms INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_matches_created ON matches(created_at);

CREATE TABLE IF NOT EXISTS match_participants (
  match_id TEXT NOT NULL REFERENCES matches(id),
  player_id TEXT NOT NULL REFERENCES players(id),
  nickname TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  wrong INTEGER NOT NULL DEFAULT 0,
  unanswered INTEGER NOT NULL DEFAULT 0,
  total_answer_ms INTEGER NOT NULL DEFAULT 0,
  result TEXT NOT NULL DEFAULT 'pending',  -- win | loss | draw | abandoned
  PRIMARY KEY (match_id, player_id)
);

CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id TEXT NOT NULL,
  player_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  option_index INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  points INTEGER NOT NULL,
  time_ms INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (match_id, player_id, question_id)
);

CREATE TABLE IF NOT EXISTS family_rooms (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  host_player_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'lobby',    -- lobby | active | finished | closed
  question_ids TEXT,
  question_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at TEXT
);

CREATE TABLE IF NOT EXISTS room_participants (
  room_id TEXT NOT NULL REFERENCES family_rooms(id),
  player_id TEXT NOT NULL REFERENCES players(id),
  nickname TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  wrong INTEGER NOT NULL DEFAULT 0,
  unanswered INTEGER NOT NULL DEFAULT 0,
  connected INTEGER NOT NULL DEFAULT 1,
  is_host INTEGER NOT NULL DEFAULT 0,
  joined_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (room_id, player_id)
);

CREATE TABLE IF NOT EXISTS room_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  room_code TEXT NOT NULL,
  player_id TEXT NOT NULL,
  nickname TEXT NOT NULL,
  score INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  rank INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_room_results_room ON room_results(room_id);

CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT NOT NULL UNIQUE,
  consent INTEGER NOT NULL DEFAULT 0,
  player_nickname TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'result-screen',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`)

// ---------- question seed ----------
const row = db.prepare('SELECT COUNT(*) AS c FROM questions').get()
if (row.c === 0) {
  const ins = db.prepare(`INSERT INTO questions (id, question, options, correct_answer, explanation, category, difficulty, active)
    VALUES (@id, @question, @options, @correctAnswer, @explanation, @category, @difficulty, 1)`)
  const tx = db.transaction(() => {
    for (const q of seed.questions) {
      ins.run({ ...q, options: JSON.stringify(q.options) })
    }
  })
  tx()
  console.log(`[db] seeded ${seed.questions.length} questions`)
}

// ---------- helpers ----------
function pickQuestions(n) {
  const rows = db.prepare('SELECT id FROM questions WHERE active = 1 ORDER BY random() LIMIT ?').all(n)
  return rows.map(r => r.id)
}
function getQuestion(id) {
  const r = db.prepare('SELECT * FROM questions WHERE id = ?').get(id)
  if (!r) return null
  return { ...r, options: JSON.parse(r.options) }
}
function correctIndexOf(id) {
  const r = db.prepare('SELECT correct_answer FROM questions WHERE id = ?').get(id)
  return r ? r.correct_answer : -1
}
function upsertPlayer(id, nickname) {
  db.prepare(`INSERT INTO players (id, nickname) VALUES (?, ?)
    ON CONFLICT(id) DO UPDATE SET nickname = excluded.nickname, last_seen = datetime('now')`).run(id, nickname)
}
function playerStats(id) {
  return db.prepare('SELECT id, nickname, elo, wins, losses, draws, matches, total_points AS totalPoints, correct_answers AS correctAnswers, total_answers AS totalAnswers FROM players WHERE id = ?').get(id)
}
function activeQuestionsCount() {
  return db.prepare('SELECT COUNT(*) AS c FROM questions WHERE active = 1').get().c
}

module.exports = { db, DB_PATH, pickQuestions, getQuestion, correctIndexOf, upsertPlayer, playerStats, activeQuestionsCount }
