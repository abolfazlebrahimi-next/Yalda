'use client'
// lib/identity.js — persistent lightweight identity + onboarding profile
//
// Everything the player owns (device id, phone, name, avatar) lives in
// localStorage. The id is what the server uses as a key, so signing out must
// never throw it away — otherwise the Elo history of the device is lost.
import { saveNickname as saveToServer } from './api'

const KEY = 'shahnameh-baz.identity.v1'

const EMPTY = {
  playerId: '',
  nickname: '',
  firstName: '',
  lastName: '',
  phone: '',
  avatar: '',
  joinedAt: 0,
}

function makeId() {
  const hex = (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID().replace(/-/g, '')
    : Math.random().toString(36).slice(2) + Date.now().toString(36)
  return ('p' + hex).slice(0, 32)
}

function write(id) {
  try { window.localStorage.setItem(KEY, JSON.stringify(id)) } catch {}
  return id
}

export function getIdentity() {
  if (typeof window === 'undefined') return { ...EMPTY }
  let id = null
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) id = JSON.parse(raw)
  } catch {}
  if (!id || !id.playerId) {
    id = { ...EMPTY, playerId: makeId(), joinedAt: Date.now() }
    write(id)
  }
  return { ...EMPTY, ...id }
}

/** merge any profile fields and persist them */
export function saveProfile(patch = {}) {
  const next = { ...getIdentity(), ...patch }
  if (patch.firstName || patch.nickname) {
    next.nickname = String((patch.nickname || patch.firstName || next.nickname) || '').trim().slice(0, 24)
  }
  if (!next.joinedAt) next.joinedAt = Date.now()
  write(next)
  if (next.nickname) {
    // the picked face goes to the server too, so the leaderboard shows it
    saveToServer(next.playerId, next.nickname, patch.avatar ? next.avatar : undefined).catch(() => {})
  }
  return next
}

export function saveNickname(nickname) {
  return saveProfile({ nickname })
}

export const fullName = id => [id?.firstName, id?.lastName].filter(Boolean).join(' ').trim()

/** signed in = phone verified + a first name stored */
export function isSignedIn(id = getIdentity()) {
  return Boolean(id.phone && id.firstName)
}

/** keep the player id (server key + Elo) but forget the person */
export function signOut() {
  const id = getIdentity()
  write({
    ...id,
    firstName: '',
    lastName: '',
    phone: '',
    nickname: '',
    avatar: '',
    signedOutAt: Date.now(),
  })
}

export function clearIdentity() {
  if (typeof window !== 'undefined') window.localStorage.removeItem(KEY)
}

export const maskPhone = phone => {
  const p = String(phone || '')
  return p.length >= 11 ? `${p.slice(0, 4)}•••${p.slice(-3)}` : p
}
