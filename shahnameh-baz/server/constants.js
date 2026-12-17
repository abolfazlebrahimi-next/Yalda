// server/constants.js — shared tuning values (single source of truth)
const QUESTION_TIME = 15000      // ms per question
const REVEAL_TIME = 4200         // ms of answer reveal between questions
const INTRO_TIME = 4200          // ms of "match starting" intro
const QUEUE_TTL = 120000         // max wait in matchmaking queue
const DISCONNECT_GRACE = 25000   // grace before a disconnected player counts as abandoned
const QUESTIONS_PER_MATCH = 10
const MAX_ROOM_PLAYERS = 10
const MIN_ROOM_PLAYERS = 2
const SPEED_BONUS = 30           // max bonus points for fast answers
const ELO_K = 32
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789' // no 0/O/1/I/L

module.exports = { QUESTION_TIME, REVEAL_TIME, INTRO_TIME, QUEUE_TTL, DISCONNECT_GRACE, QUESTIONS_PER_MATCH, MAX_ROOM_PLAYERS, MIN_ROOM_PLAYERS, SPEED_BONUS, ELO_K, CODE_ALPHABET }
