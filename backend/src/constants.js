// server/constants.js — shared tuning values (single source of truth)
const QUESTION_TIME = 15000      // ms per question
const REVEAL_TIME = 4200         // ms of answer reveal between questions
const INTRO_TIME = 4200          // ms of "match starting" intro
const QUEUE_TTL = 120000         // max wait in matchmaking queue
const DISCONNECT_GRACE = 25000   // grace before a disconnected player counts as abandoned
const QUESTIONS_PER_MATCH = 7   // هفت‌خوان: one question per khan
const MAX_ROOM_PLAYERS = 10
const MIN_ROOM_PLAYERS = 2
const SPEED_BONUS = 30           // max bonus points for fast answers
const ELO_K = 32
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789' // no 0/O/1/I/L

// اگر تا این مدت حریفی پیدا نشد، یکی از شخصیت‌های شاهنامه روبه‌روی بازیکن می‌ایستد
// how long a player waits in the queue before a character steps in (0 = never)
const BOT_FALLBACK_MS = Math.max(0, parseInt(process.env.BOT_FALLBACK_MS || '10000', 10) || 0)

// سختیِ بات از روی امتیازش تعیین می‌شود: امتیاز بالاتر = دقیق‌تر و سریع‌تر
const BOT_CHARACTERS = [
  { playerId: 'bot-rostam',   nickname: 'رستم',        avatar: 'thinker',  elo: 1240 },
  { playerId: 'bot-sohrab',   nickname: 'سهراب',       avatar: 'friend',   elo: 1150 },
  { playerId: 'bot-faranak',  nickname: 'فرانک',       avatar: 'champion', elo: 1060 },
  { playerId: 'bot-shahrnaz', nickname: 'شهرناز',      avatar: 'scholar',  elo: 980 },
  { playerId: 'bot-zahhak',   nickname: 'ضحاک',        avatar: 'gamer',    elo: 900 },
  { playerId: 'bot-kaveh',    nickname: 'کاوهٔ آهنگر', avatar: 'yalda',    elo: 820 },
]

module.exports = { QUESTION_TIME, REVEAL_TIME, INTRO_TIME, QUEUE_TTL, DISCONNECT_GRACE, QUESTIONS_PER_MATCH, MAX_ROOM_PLAYERS, MIN_ROOM_PLAYERS, SPEED_BONUS, ELO_K, CODE_ALPHABET, BOT_FALLBACK_MS, BOT_CHARACTERS }
