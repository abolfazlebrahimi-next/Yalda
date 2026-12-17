'use client'
// lib/identity.js — persistent lightweight identity (nickname only, no personal data)
import { saveNickname as saveToServer } from './api'

const KEY = 'shahnameh-baz.identity.v1'

function makeId() {
  const hex = (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID().replace(/-/g, '')
    : Math.random().toString(36).slice(2) + Date.now().toString(36)
  return ('p' + hex).slice(0, 32)
}

export function getIdentity() {
  if (typeof window === 'undefined') return { playerId: '', nickname: '' }
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) {
      const id = JSON.parse(raw)
      if (id && id.playerId) return id
    }
  } catch {}
  const id = { playerId: makeId(), nickname: '' }
  window.localStorage.setItem(KEY, JSON.stringify(id))
  return id
}

export function saveNickname(nickname) {
  const id = getIdentity()
  id.nickname = String(nickname || '').trim().slice(0, 24)
  window.localStorage.setItem(KEY, JSON.stringify(id))
  // best-effort server sync (never blocks the game)
  saveToServer(id.playerId, id.nickname).catch(() => {})
  return id
}

export function clearIdentity() {
  if (typeof window !== 'undefined') window.localStorage.removeItem(KEY)
}
