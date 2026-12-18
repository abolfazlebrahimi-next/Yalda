'use client'
// lib/family-sessions.js — the player's own list of family-room sessions
//
// The realtime engine allows one live room membership at a time (a game rule),
// but the player should still see, manage, re-enter and delete every session
// they created or joined on this device — not be stuck with a single one.
//
// Each session: { code, role: 'host'|'guest', createdAt, lastSeenAt }
// Stored in localStorage so the list survives reloads and server restarts.

const KEY = 'shahnameh-baz.family.sessions.v1'
const MAX_SESSIONS = 12

function read() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(KEY)
    const list = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list.filter(s => s && typeof s.code === 'string') : []
  } catch {
    return []
  }
}

function write(list) {
  try { window.localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_SESSIONS))) } catch {}
}

/** newest activity first */
export function listSessions() {
  return read().sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0))
}

export function getSession(code) {
  const c = String(code || '').toUpperCase()
  return read().find(s => s.code === c) || null
}

/** create or refresh a session entry; returns the updated list */
export function rememberSession(code, role) {
  const c = String(code || '').toUpperCase()
  if (!/^[A-Z0-9]{6}$/.test(c)) return listSessions()
  const now = Date.now()
  const list = read().filter(s => s.code !== c)
  const prev = getSession(c)
  list.unshift({
    code: c,
    role: role === 'host' ? 'host' : (prev?.role === 'host' ? 'host' : 'guest'),
    createdAt: prev?.createdAt || now,
    lastSeenAt: now,
  })
  write(list)
  return listSessions()
}

/** only refresh lastSeenAt (role and creation time stay untouched) */
export function touchSession(code) {
  const c = String(code || '').toUpperCase()
  const list = read()
  const s = list.find(x => x.code === c)
  if (s) {
    s.lastSeenAt = Date.now()
    write(list)
  }
  return listSessions()
}

/** drop a session from the list (the room itself is closed server-side by the engine) */
export function forgetSession(code) {
  const c = String(code || '').toUpperCase()
  write(read().filter(s => s.code !== c))
  return listSessions()
}
