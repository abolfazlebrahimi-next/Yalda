'use client'
// lib/api.js — thin REST client (all realtime actions go through Socket.IO)
import { getIdentity } from './identity'

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  const id = getIdentity()
  if (id.playerId) headers['x-player-id'] = id.playerId
  const res = await fetch(path, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'خطای غیرمنتظره در ارتباط با سرور')
  return data
}

export function saveNickname(playerId, nickname) {
  return fetch('/api/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ playerId, nickname }),
  }).then(r => r.json()).catch(() => {})
}

export const getLeaderboard = (page = 1, size = 20) => request(`/api/leaderboard?page=${page}&size=${size}`)
export const getRoomInfo = code => request(`/api/room/${encodeURIComponent(code)}`)
export const getMeta = () => request('/api/meta')
export const submitLead = payload => request('/api/leads', { method: 'POST', body: JSON.stringify(payload) })

export const adminGetQuestions = token => request('/api/admin/questions', { headers: { 'x-admin-token': token } })
export const adminUpdateQuestion = (token, id, patch) => request(`/api/admin/questions/${id}`, { method: 'PUT', headers: { 'x-admin-token': token }, body: JSON.stringify(patch) })
export const adminCreateQuestion = (token, q) => request('/api/admin/questions', { method: 'POST', headers: { 'x-admin-token': token }, body: JSON.stringify(q) })
export const adminDeleteQuestion = (token, id) => request(`/api/admin/questions/${id}`, { method: 'DELETE', headers: { 'x-admin-token': token } })
export const adminGetStats = token => request('/api/admin/stats', { headers: { 'x-admin-token': token } })
