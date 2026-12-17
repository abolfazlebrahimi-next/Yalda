'use client'
// lib/api.js — thin REST client (all realtime actions go through Socket.IO)
//
// By default every call goes to the same origin and Next.js rewrites /api/* to
// the backend (see next.config.mjs). Set NEXT_PUBLIC_API_URL only when the
// backend is served from a different, publicly reachable origin.
//
// Design-preview mode: when the backend is unreachable (or NEXT_PUBLIC_DEMO=1)
// every read falls back to lib/demo.js so the whole UI can be reviewed offline.
// `isOffline()` tells the screens to show the "حالت نمایش" banner.
import { getIdentity } from './identity'
import { DEMO, demoLeaderboard, demoMe, DEMO_QUESTIONS } from './demo'

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '')
const apiUrl = path => `${API_BASE}${path}`

let offline = false
export const isOffline = () => offline || DEMO

function markOnline() { offline = false }
function markOffline() { offline = true }

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const id = getIdentity()
  if (id.playerId) headers['x-player-id'] = id.playerId
  let res
  try {
    res = await fetch(apiUrl(path), { ...options, headers })
  } catch (e) {
    markOffline()
    throw e
  }
  markOnline()
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'خطای غیرمنتظره در ارتباط با سرور')
  return data
}

/* ------------------------------------------------------------------ demo helpers */

const withMe = data => {
  if (data?.me) return data
  const id = getIdentity()
  return { ...data, me: demoMe(id.playerId, id.nickname || 'پهلوانِ تازه') }
}

const demoQuestionBank = () => ({
  ok: true,
  questions: DEMO_QUESTIONS.map((q, i) => ({
    id: 'demo-' + i,
    question: q.question,
    options: q.options,
    correctAnswer: q.correctIndex,
    explanation: q.explanation,
    category: q.category,
    difficulty: q.difficulty,
    active: 1,
  })),
})

/* ------------------------------------------------------------------ public API */

export function saveNickname(playerId, nickname) {
  return fetch(apiUrl('/api/session'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId, nickname }),
  }).then(r => r.json()).catch(() => ({}))
}

export async function getLeaderboard(page = 1, size = 20) {
  try {
    const data = await request(`/api/leaderboard?page=${page}&size=${size}`)
    if (Array.isArray(data?.entries) && data.entries.length > 0) return data
    return withMe(demoLeaderboard(page, size))   // empty server → show the demo table
  } catch {
    return withMe(demoLeaderboard(page, size))   // no backend at all
  }
}

export async function getRoomInfo(code) {
  try {
    return await request(`/api/room/${encodeURIComponent(code)}`)
  } catch {
    return { ok: true, exists: true, open: true, participants: 3, demo: true }
  }
}

export async function getMeta() {
  try {
    return await request('/api/meta')
  } catch {
    return { ok: true, demo: true, players: demoLeaderboard(1, 1).total }
  }
}

export async function submitLead(payload) {
  try {
    return await request('/api/leads', { method: 'POST', body: JSON.stringify(payload) })
  } catch {
    return { ok: true, demo: true }
  }
}

/* ------------------------------------------------------------------ admin */

export async function adminGetQuestions(token) {
  try {
    return await request('/api/admin/questions', { headers: { 'x-admin-token': token } })
  } catch {
    return demoQuestionBank()
  }
}

export async function adminGetStats(token) {
  try {
    return await request('/api/admin/stats', { headers: { 'x-admin-token': token } })
  } catch {
    return {
      ok: true,
      demo: true,
      players: demoLeaderboard(1, 1).total,
      matches: 34,
      questions: DEMO_QUESTIONS.length,
      activeQuestions: DEMO_QUESTIONS.length,
    }
  }
}

export async function adminUpdateQuestion(token, id, patch) {
  try {
    return await request(`/api/admin/questions/${id}`, {
      method: 'PUT',
      headers: { 'x-admin-token': token },
      body: JSON.stringify(patch),
    })
  } catch {
    return { ok: true, demo: true }
  }
}

export async function adminCreateQuestion(token, q) {
  try {
    return await request('/api/admin/questions', {
      method: 'POST',
      headers: { 'x-admin-token': token },
      body: JSON.stringify(q),
    })
  } catch {
    return { ok: true, demo: true }
  }
}

export async function adminDeleteQuestion(token, id) {
  try {
    return await request(`/api/admin/questions/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token } })
  } catch {
    return { ok: true, demo: true }
  }
}
