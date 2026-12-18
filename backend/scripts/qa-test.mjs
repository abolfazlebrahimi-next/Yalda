// scripts/qa-test.mjs — real multiplayer QA with separate socket clients
// Tests: duel matchmaking, synchronized questions, scoring, family rooms,
// failure scenarios (invalid code, duplicate answers, disconnects, isolation).
import { io } from 'socket.io-client'

const URL = process.env.QA_URL || process.env.API_URL || 'http://127.0.0.1:4000'
let pass = 0, fail = 0
const results = []
function check(name, cond, extra = '') {
  if (cond) { pass++; results.push(`PASS  ${name}`) }
  else { fail++; results.push(`FAIL  ${name} ${extra}`) }
}
const sleep = ms => new Promise(r => setTimeout(r, ms))

function client(playerId, nickname) {
  const s = io(URL, { transports: ['websocket'], reconnection: false })
  const state = { states: [], finished: null, session: null, statesData: [] }
  s.on('session:ok', d => { state.session = d })
  s.on('duel:state', d => { state.states.push(d) })
  s.on('duel:finished', d => { state.finished = d })
  s.on('room:state', d => { state.room = d; state.statesData.push(d) })
  s.on('error', e => { state.lastError = e })
  s.on('connect', () => s.emit('session:register', { playerId, nickname }))
  state.s = s
  state.emit = (ev, payload) => new Promise(res => s.emit(ev, payload, res))
  state.waitFor = async (fn, timeout = 20000, poll = 200) => {
    const t0 = Date.now()
    while (Date.now() - t0 < timeout) {
      if (fn(state)) return true
      await sleep(poll)
    }
    return false
  }
  return state
}

const ID = n => 'qa' + n + 'xxxxxxxxxxxxxxxxxxxxxxxx' // 32 chars, matches isId regex
const QUESTION_TIME = 15000

async function testDuelMatch() {
  console.log('\n== T1: duel matchmaking (two real players) ==')
  const A = client(ID(1), 'رستم‌آزمون')
  const B = client(ID(2), 'سهراب‌آزمون')
  await sleep(600)
  const jA = await A.emit('duel:queue:join')
  check('A joins queue', jA.ok && jA.code === 'queued')
  const jB = await B.emit('duel:queue:join')
  check('B joins queue', jB.ok)
  const matched = await Promise.all([
    A.waitFor(s => s.states.length > 0, 8000),
    B.waitFor(s => s.states.length > 0, 8000),
  ])
  check('A got matched state', matched[0])
  check('B got matched state', matched[1])
  await sleep(4600) // intro

  // verify same questions across 10 rounds
  let sameQuestions = true
  let noCorrectLeak = true
  let idxOk = true
  const answersA = [], answersB = []
  for (let round = 0; round < 10; round++) {
    const sA = A.states.at(-1), sB = B.states.at(-1)
    if (!sA || !sB) { idxOk = false; break }
    if (sA.question?.id !== sB.question?.id) sameQuestions = false
    if (sA.question && sA.question.correctIndex !== undefined) noCorrectLeak = false
    if (sA.index !== round || sB.index !== round) idxOk = false
    // answer: A always correct option 0..3 cycling but wrong sometimes; B picks random
    if (sA.phase === 'question' && sA.question) {
      const pickA = round % 2 === 0 ? 1 : 2
      answersA.push(await A.emit('duel:answer', { matchId: sA.matchId, questionId: sA.question.id, option: pickA }))
      await sleep(300)
      const pickB = round % 3 === 0 ? 0 : (round % 3 === 1 ? 1 : 2)
      answersB.push(await B.emit('duel:answer', { matchId: sB.matchId, questionId: sB.question.id, option: pickB }))
    }
    // wait for reveal then next question
    await A.waitFor(s => s.states.at(-1).phase === 'reveal', 12000, 150)
    await B.waitFor(s => s.states.at(-1).phase === 'reveal', 12000, 150)
    // duplicate answer attempt
    if (round === 0) {
      const dup = await A.emit('duel:answer', { matchId: sA.matchId, questionId: sA.question.id, option: 0 })
      check('duplicate answer rejected', !dup.ok && dup.code === 'not_accepting', `got ${JSON.stringify(dup)}`)
    }
    if (round < 9) {
      await A.waitFor(s => s.states.at(-1).phase === 'question' && s.states.at(-1).index === round + 1, 10000, 150)
      await B.waitFor(s => s.states.at(-1).phase === 'question' && s.states.at(-1).index === round + 1, 10000, 150)
    }
  }
  check('both got identical question sequence', sameQuestions)
  check('correct answer never leaked during question phase', noCorrectLeak)
  check('synchronized round index', idxOk)
  check('all answers accepted for A', answersA.every(r => r.ok), JSON.stringify(answersA.filter(r => !r.ok)))
  check('all answers accepted for B', answersB.every(r => r.ok))

  const fin = await Promise.all([A.waitFor(s => s.finished, 8000), B.waitFor(s => s.finished, 8000)])
  check('A received duel:finished', fin[0])
  check('B received duel:finished', fin[1])
  const fA = A.finished, fB = B.finished
  check('consistent winner on both sides', fA.winnerId === fB.winnerId, JSON.stringify({ a: fA.winnerId, b: fB.winnerId }))
  check('scores consistent', fA.me.score + fA.opponent.score === fB.me.score + fB.opponent.score)
  check('winner matches higher score', (fA.winnerId === fA.me.playerId) === (fA.me.score >= fA.opponent.score) || fA.myResult === 'draw')
  check('myResult present', ['win', 'loss', 'draw'].includes(fA.myResult))
  check('leaderboard rank returned', typeof fA.newLeaderboardRank === 'number' && fA.newLeaderboardRank >= 1)

  // verify leaderboard via REST
  const lb = await fetch(`${URL}/api/leaderboard`).then(r => r.json())
  check('leaderboard has both players', lb.entries.length >= 2 && lb.entries.some(e => e.nickname === 'رستم‌آزمون') && lb.entries.some(e => e.nickname === 'سهراب‌آزمون'))
  const win = lb.entries.find(e => e.nickname === (fA.me.score >= fA.opponent.score ? 'رستم‌آزمون' : 'سهراب‌آزمون'))
  check('winner has 1 win in leaderboard', win && win.wins >= 1, JSON.stringify(win))
  check('leaderboard matches > 0', lb.entries.every(e => e.matches >= 1))

  // no match while in queue duplicate
  const dupQ = await A.emit('duel:queue:join')
  check('re-join queue ok after match finished', dupQ.ok)
  await A.emit('duel:queue:cancel')
  A.s.disconnect(); B.s.disconnect()
  return { scoreA: fA.me.score, scoreB: fA.opponent.score }
}

async function testQueueCancelAndTimeout() {
  console.log('\n== T2: queue cancel / single player ==')
  const C = client(ID(3), 'تنها‌پهلوان')
  await sleep(400)
  const j = await C.emit('duel:queue:join')
  check('solo queue join ok', j.ok)
  const cancel = await C.emit('duel:queue:cancel')
  check('cancel works', cancel.ok)
  C.s.disconnect()
}

async function testSimultaneousQueue() {
  console.log('\n== T3: three simultaneous queue joins -> exactly one match ==')
  const D = client(ID(4), 'دلاور۱')
  const E = client(ID(5), 'دلاور۲')
  const F = client(ID(6), 'دلاور۳')
  await sleep(400)
  const r = await Promise.all([D.emit('duel:queue:join'), E.emit('duel:queue:join'), F.emit('duel:queue:join')])
  check('all three joins accepted', r.every(x => x.ok))
  await sleep(1500)
  const matchedCount = [D, E, F].filter(c => c.states.length > 0).length
  const waitingCount = 3 - matchedCount
  check('exactly 2 matched, 1 waiting', matchedCount === 2 && waitingCount === 1, `matched=${matchedCount}`)
  // cleanup: cancel waiter, force abort by disconnecting both
  await F.emit('duel:queue:cancel')
  D.s.disconnect(); E.s.disconnect(); F.s.disconnect()
  await sleep(300)
}

async function testDisconnectMidMatch() {
  console.log('\n== T4: disconnect mid-match ==')
  const G = client(ID(7), 'فراری')
  const H = client(ID(8), 'پایدار')
  await sleep(400)
  await Promise.all([G.emit('duel:queue:join'), H.emit('duel:queue:join')])
  const ok = await Promise.all([G.waitFor(s => s.states.length > 0, 8000), H.waitFor(s => s.states.length > 0, 8000)])
  check('match created', ok.every(Boolean))
  await sleep(4600)
  // G answers q1 then disconnects
  const s1 = G.states.at(-1)
  await G.emit('duel:answer', { matchId: s1.matchId, questionId: s1.question.id, option: 1 })
  G.s.disconnect()
  await H.waitFor(s => s.states.at(-1)?.opponent?.connected === false, 8000, 200)
  check('H sees opponent disconnected', H.states.at(-1)?.opponent?.connected === false)
  // H keeps playing; after 25s grace G is marked abandoned; match must still finish correctly
  for (let round = 0; round < 9; round++) {
    await H.waitFor(s => s.states.at(-1)?.phase === 'question', 30000, 200)
    const cur = H.states.at(-1)
    if (cur.phase !== 'question' || !cur.question) continue
    await H.emit('duel:answer', { matchId: cur.matchId, questionId: cur.question.id, option: round % 2 === 0 ? 1 : 2 })
    if (round < 8) await H.waitFor(s => s.states.at(-1)?.index === round + 1, 30000, 200)
  }
  const finished = await H.waitFor(s => s.finished, 60000, 500)
  check('match finished despite opponent leaving', finished)
  if (H.finished) {
    check('disconnected player counted as loss', H.finished.opponent.score < H.finished.me.score || H.finished.myResult === 'win', JSON.stringify({ m: H.finished.me.score, o: H.finished.opponent.score }))
    check('winner is remaining player', H.finished.winnerId === H.finished.me.playerId)
    check('duration present', typeof H.finished.durationMs === 'number')
  }
  H.s.disconnect()
  await sleep(300)
}

async function testFamilyRoom() {
  console.log('\n== T5: family room full flow (3 players) ==')
  const host = client(ID(11), 'میزبان‌یلدا')
  const p2 = client(ID(12), 'عضو۲')
  const p3 = client(ID(13), 'عضو۳')
  await sleep(400)

  const created = await host.emit('room:create')
  check('room created with 6-char code', created.ok && /^[A-Z0-9]{6}$/.test(created.code || ''), JSON.stringify(created))

  const bad = await p2.emit('room:join', { code: 'ZZZZZZ' })
  check('invalid code rejected', !bad.ok, JSON.stringify(bad))
  const short = await p2.emit('room:join', { code: 'ABC' })
  check('short code rejected', !short.ok)

  const j2 = await p2.emit('room:join', { code: created.code })
  const j3 = await p3.emit('room:join', { code: created.code })
  check('p2 joined', j2.ok)
  check('p3 joined', j3.ok)

  // lobby state seen by all
  await host.waitFor(s => s.room && s.room.participants.length === 3, 5000)
  check('lobby shows 3 participants', host.room?.participants?.length === 3)
  check('host flag correct', host.room.hostId === host.session.playerId)
  check('p3 sees host', p3.room.hostId === host.session.playerId)

  // start blocked while alone already covered; start now with 3
  const start = await host.emit('room:start')
  check('host starts game', start.ok, JSON.stringify(start))
  const notHost = await p2.emit('room:start')
  check('non-host cannot start (lobby only anyway)', !notHost.ok)

  await Promise.all([host.waitFor(s => s.room.phase === 'question', 12000, 200), p2.waitFor(s => s.room.phase === 'question', 12000, 200), p3.waitFor(s => s.room.phase === 'question', 12000, 200)])
  check('all reach question phase simultaneously', [host, p2, p3].every(s => s.room.phase === 'question'))

  let sameQ = true, noLeak = true
  const deadlineSync = []
  for (let round = 0; round < 10; round++) {
    const s1 = host.room, s2 = p2.room, s3 = p3.room
    if (s1.question?.id !== s2.question?.id || s1.question?.id !== s3.question?.id) sameQ = false
    if (s1.question && s1.question.correctIndex !== undefined) noLeak = false
    deadlineSync.push([s1.phaseEndsAt, s2.phaseEndsAt, s3.phaseEndsAt])
    // p2 always correct-looking pick=1, p3 picks 2, host picks 0
    if (s1.phase === 'question') {
      await host.emit('room:answer', { questionId: s1.question.id, option: round % 2 === 0 ? 0 : 3 })
      await p2.emit('room:answer', { questionId: s2.question.id, option: 1 })
      await p3.emit('room:answer', { questionId: s3.question.id, option: 2 })
      const dup = await p2.emit('room:answer', { questionId: s2.question.id, option: 2 })
      if (round === 0) check('duplicate room answer rejected', !dup.ok && dup.code === 'not_accepting', JSON.stringify(dup))
    }
    await Promise.all([
      host.waitFor(s => s.room.phase === 'reveal', 12000, 150),
      p2.waitFor(s => s.room.phase === 'reveal', 12000, 150),
      p3.waitFor(s => s.room.phase === 'reveal', 12000, 150),
    ])
    if (round < 9) await Promise.all([
      host.waitFor(s => s.room.phase === 'question' && s.room.index === round + 1, 10000, 150),
      p2.waitFor(s => s.room.phase === 'question' && s.room.index === round + 1, 10000, 150),
      p3.waitFor(s => s.room.phase === 'question' && s.room.index === round + 1, 10000, 150),
    ])
  }
  check('family identical questions for all 3', sameQ)
  check('family no correct-answer leak', noLeak)
  check('question deadlines synchronized (±1s)', deadlineSync.every(d => Math.abs(d[0] - d[1]) < 1000 && Math.abs(d[0] - d[2]) < 1000), JSON.stringify(deadlineSync[0]))

  const done = await Promise.all([
    host.waitFor(s => s.room.status === 'finished', 10000, 200),
    p2.waitFor(s => s.room.status === 'finished', 10000, 200),
    p3.waitFor(s => s.room.status === 'finished', 10000, 200),
  ])
  check('family match finished for all', done.every(Boolean))
  const results = host.room.results
  check('final ranking present with 3 entries', results?.length === 3, JSON.stringify(results))
  check('ranking sorted by score desc', results[0].score >= results[1].score && results[1].score >= results[2].score)
  check('ranks numbered 1..3', results.map(r => r.rank).join(',') === '1,2,3')

  // global leaderboard isolation: fetch and confirm family-only players absent
  const lb = await fetch(`${URL}/api/leaderboard`).then(r => r.json())
  check('family scores NOT in global leaderboard', !lb.entries.some(e => ['میزبان‌یلدا', 'عضو۲', 'عضو۳'].includes(e.nickname)), JSON.stringify(lb.entries.map(e => e.nickname)))

  // room restart by host
  const restart = await host.emit('room:restart')
  check('host can restart room', restart.ok, JSON.stringify(restart))
  await host.waitFor(s => s.room.status === 'lobby', 5000)
  check('room back to lobby', host.room.status === 'lobby')
  check('scores reset in lobby', host.room.participants.every(p => p.score === 0))

  // non-member cannot answer
  const outsider = client(ID(14), 'غریبه')
  await sleep(400)
  const outsiderStart = await host.emit('room:start')
  check('host restarts game for access test', outsiderStart.ok)
  await host.waitFor(s => s.room.phase === 'question', 12000, 200)
  const oAns = await outsider.emit('room:answer', { questionId: host.room.question.id, option: 0 })
  check('outsider cannot answer another room', !oAns.ok, JSON.stringify(oAns))
  const oJoin = await outsider.emit('room:join', { code: created.code })
  check('join during active game rejected', !oJoin.ok && oJoin.code === 'started', JSON.stringify(oJoin))

  // host leaves -> closed
  host.s.disconnect()
  await sleep(500)
  p2.s.disconnect(); p3.s.disconnect(); outsider.s.disconnect()
  return created.code
}

async function testLeads() {
  console.log('\n== T6: lead generation API ==')
  const bad = await fetch(`${URL}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '12345' }) }).then(r => r.json())
  check('invalid phone rejected', bad.ok === false)
  const ok = await fetch(`${URL}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '0912 345 6789', consent: true, nickname: 'رستم‌آزمون' }) }).then(r => r.json())
  check('valid phone stored', ok.ok === true && ok.stored === true, JSON.stringify(ok))
  const dup = await fetch(`${URL}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '+989123456789', consent: false }) }).then(r => r.json())
  check('duplicate phone idempotent', dup.ok === true && dup.duplicate === true, JSON.stringify(dup))
}

async function testAdmin() {
  console.log('\n== T7: admin API ==')
  const noTok = await fetch(`${URL}/api/admin/questions`).then(r => r.status)
  check('admin blocked without token', noTok === 401)
  const badTok = await fetch(`${URL}/api/admin/questions`, { headers: { 'x-admin-token': 'wrong' } }).then(r => r.status)
  check('admin blocked with wrong token', badTok === 401)
  const qs = await fetch(`${URL}/api/admin/questions`, { headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404' } }).then(r => r.json())
  check('admin can list questions', qs.ok && qs.questions.length >= 30)
  const put = await fetch(`${URL}/api/admin/questions/q001`, { method: 'PUT', headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404', 'Content-Type': 'application/json' }, body: JSON.stringify({ explanation: 'تست ویرایش' }) }).then(r => r.json())
  check('admin can edit question', put.ok)
  const back = await fetch(`${URL}/api/admin/questions/q001`, { method: 'PUT', headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404', 'Content-Type': 'application/json' }, body: JSON.stringify({ explanation: 'رخش اسب وفادار و پیل‌تن رستم بود؛ اسبی که جز رستم هیچ‌کس نمی‌توانست آن را تروار کند.' }) }).then(r => r.json())
  check('restore q001 explanation', back.ok)
  const stats = await fetch(`${URL}/api/admin/stats`, { headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404' } }).then(r => r.json())
  check('admin stats endpoint works', stats.ok && typeof stats.counts.players === 'number')
  // question toggle: inactive questions must not appear in matches
  const dq = await fetch(`${URL}/api/admin/questions/q009`, { method: 'PUT', headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404', 'Content-Type': 'application/json' }, body: JSON.stringify({ active: false }) }).then(r => r.json())
  check('admin can disable question', dq.ok)
  const re = await fetch(`${URL}/api/admin/questions/q009`, { method: 'PUT', headers: { 'x-admin-token': process.env.QA_ADMIN_TOKEN || 'yalda-admin-1404', 'Content-Type': 'application/json' }, body: JSON.stringify({ active: true }) }).then(r => r.json())
  check('admin can re-enable question', re.ok)
}

async function testSelfPairing() {
  console.log('\n== T8: duplicate session & self-pairing protection ==')
  const X1 = client(ID(21), 'دوقلو')
  await sleep(400)
  await X1.emit('duel:queue:join')
  const X2 = client(ID(21), 'دوقلو') // same playerId, second socket (like second tab)
  await sleep(600)
  check('old session replaced (disconnected)', X1.s.disconnected, `old socket alive: ${!X1.s.disconnected}`)
  check('new session registered', X2.session?.playerId === ID(21))
  await sleep(1200)
  // must not pair with itself: no match created for solo
  check('solo player never self-pairs', X2.states.length === 0, `states=${X2.states.length}`)
  await X2.emit('duel:queue:cancel')
  X2.s.disconnect()
}

async function run() {
  console.log(`QA against ${URL}`)
  try { await testDuelMatch() } catch (e) { fail++; results.push('FAIL T1 exception: ' + e.message) }
  try { await testQueueCancelAndTimeout() } catch (e) { fail++; results.push('FAIL T2 exception: ' + e.message) }
  try { await testSimultaneousQueue() } catch (e) { fail++; results.push('FAIL T3 exception: ' + e.message) }
  try { await testDisconnectMidMatch() } catch (e) { fail++; results.push('FAIL T4 exception: ' + e.message) }
  try { await testFamilyRoom() } catch (e) { fail++; results.push('FAIL T5 exception: ' + e.message) }
  try { await testLeads() } catch (e) { fail++; results.push('FAIL T6 exception: ' + e.message) }
  try { await testAdmin() } catch (e) { fail++; results.push('FAIL T7 exception: ' + e.message) }
  try { await testSelfPairing() } catch (e) { fail++; results.push('FAIL T8 exception: ' + e.message) }

  console.log('\n======== RESULTS ========')
  for (const r of results) console.log(r)
  console.log(`\nTOTAL: ${pass} pass, ${fail} fail`)
  process.exit(fail > 0 ? 1 : 0)
}
run()
