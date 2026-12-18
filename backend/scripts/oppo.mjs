// scripts/oppo.mjs — a scripted opponent for visual testing (joins queue or creates room)
// usage: node scripts/oppo.mjs duel   |   node scripts/oppo.mjs room
import { io } from 'socket.io-client'

const URL = process.env.QA_URL || process.env.API_URL || 'http://127.0.0.1:4000'
const mode = process.argv[2] || 'duel'
const pid = 'oppo' + Math.random().toString(36).slice(2, 14).padEnd(12, '0') + 'xxxxxxxxxxxxxx'.slice(0, 19)
const s = io(URL, { transports: ['websocket'] })
const emit = (ev, payload) => new Promise(r => s.emit(ev, payload, r))

s.on('connect', async () => {
  s.emit('session:register', { playerId: pid.slice(0, 32), nickname: 'شبگرد' })
  await new Promise(r => setTimeout(r, 500))
  if (mode === 'duel') {
    const j = await emit('duel:queue:join')
    console.log('queue:', JSON.stringify(j))
  } else {
    const c = await emit('room:create')
    console.log('ROOM_CODE=' + (c.roomCode || c.code))
  }
})

let lastQ = null
s.on('duel:state', async (st) => {
  if (st.phase === 'question' && st.question && !st.myOption) {
    lastQ = st.question
    setTimeout(() => s.emit('duel:answer', { matchId: st.matchId, questionId: st.question.id, option: Math.floor(Math.random() * 4) }, () => {}), 2500)
  }
})
s.on('room:state', async (room) => {
  if (room.phase === 'question' && room.question && room.myOption == null) {
    setTimeout(() => s.emit('room:answer', { questionId: room.question.id, option: Math.floor(Math.random() * 4) }, () => {}), 2500)
  }
  if (room.status === 'lobby' && room.hostId === room.me?.playerId && room.participants.length >= 2 && !room.__started) {
    room.__started = true
    setTimeout(() => s.emit('room:start', null, (a) => console.log('start:', JSON.stringify(a))), 4000)
  }
})
process.on('SIGINT', () => process.exit(0))
setInterval(() => {}, 1 << 30)
