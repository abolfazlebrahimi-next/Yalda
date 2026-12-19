'use client'
// lib/identity.js — persistent lightweight identity + onboarding profile
//
// Everything the player owns (device id, phone, name, avatar) lives in
// localStorage. The id is what the server uses as a key, so signing out must
// never throw it away — otherwise the Elo history of the device is lost.
import { saveSession, getAccountByPhone } from './api'

const KEY = 'shahnameh-baz.identity.v1'

// names the server hands out itself — never treated as a real chosen nickname
const PLACEHOLDER_NAMES = ['قهرمان بی‌نام', 'قهرمان بی نام', 'مهمان', 'مهمانِ میدان']
const isPlaceholderName = s => PLACEHOLDER_NAMES.includes(String(s || '').trim())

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
  const full = { ...EMPTY, ...id }
  // self-healing: an older build could store only one of «name» / «nickname»,
  // and the sign-in gate used to look at one of them only — which is exactly
  // why a signed-in player was asked for a name again on the next visit.
  const name = (full.nickname || full.firstName || '').trim()
  if (name && (full.nickname !== name || full.firstName !== name)) {
    full.nickname = name
    if (!full.firstName) full.firstName = name
    write(full)
  }
  return full
}

/**
 * the server's answer is authoritative for WHO this player is: adopt the
 * canonical account id and nickname — this is what makes the same phone on
 * two devices converge to one player with one name
 */
function adoptServerPlayer(res, local, renamed = false) {
  if (!res || !res.ok || !res.player || !res.player.id) return local
  // deferred merge = the old id is mid-match on the server; re-keying now would
  // split the session — the device adopts on the next sync after the match
  if (res.deferred) return local
  const p = res.player
  let next = local
  if (p.id !== local.playerId) next = { ...next, playerId: p.id }
  if (!renamed && p.nickname && !isPlaceholderName(p.nickname) && p.nickname !== next.nickname) {
    next = { ...next, nickname: p.nickname, firstName: p.nickname }
  }
  if (!next.avatar && p.avatar) next = { ...next, avatar: p.avatar }
  return write(next)
}

/**
 * merge any profile fields, persist them and push the account to the server.
 * opts.rename marks an intentional name change from the profile screen —
 * without it the nickname already stored for this phone always wins, so a
 * second device with the same number can never fork the identity.
 */
export async function saveProfile(patch = {}, opts = {}) {
  const next = { ...getIdentity(), ...patch }
  if (patch.firstName || patch.nickname) {
    next.nickname = String((patch.nickname || patch.firstName || next.nickname) || '').trim().slice(0, 24)
  }
  if (!next.joinedAt) next.joinedAt = Date.now()
  write(next)
  if (!next.nickname) return next
  // the picked face goes to the server too, so the leaderboard shows it
  try {
    const res = await saveSession({
      playerId: next.playerId,
      nickname: next.nickname,
      avatar: patch.avatar ? next.avatar : undefined,
      phone: next.phone || undefined,
      // the real name goes up too: the admin export lists نام و نام خانوادگی
      firstName: next.firstName || undefined,
      lastName: next.lastName || undefined,
      rename: opts.rename === true,
    })
    return adoptServerPlayer(res, next, opts.rename === true)
  } catch {
    return next
  }
}

export function saveNickname(nickname) {
  const name = String(nickname || '').trim().slice(0, 24)
  if (!name) return getIdentity()
  // the in-game guards only ask for a nickname; keep the profile name in step so
  // the player is never asked to sign in again just because firstName was empty
  const id = getIdentity()
  return saveProfile({ nickname: name, firstName: id.firstName || name })
}

let syncPromise = null
/**
 * one server round-trip per page load: bind the phone, adopt the canonical
 * account and correct the local nickname. Fired by TabBar (rendered on every
 * page) and by useSession; safe to call from anywhere.
 */
export function syncIdentity() {
  if (typeof window === 'undefined') return Promise.resolve(getIdentity())
  if (syncPromise) return syncPromise
  const id = getIdentity()
  if (!id.phone && !id.nickname) return Promise.resolve(id) // brand-new guest — nothing to sync
  syncPromise = saveSession({
    playerId: id.playerId,
    nickname: id.nickname,
    avatar: id.avatar || undefined,
    phone: id.phone || undefined,
    rename: false,
  })
    .then(res => adoptServerPlayer(res, id, false))
    .catch(() => id)
  return syncPromise
}

/**
 * login flow, right after the OTP is verified: when this phone already owns an
 * account, adopt it outright — the name step is skipped entirely and the
 * player lands in the game with their existing name and face.
 */
export async function adoptExistingAccount(phone) {
  const res = await getAccountByPhone(phone)
  if (!res || !res.ok || !res.exists || !res.player || !res.player.id) return null
  const p = res.player
  const id = getIdentity()
  return write({
    ...id,
    playerId: p.id,
    nickname: p.nickname || id.nickname || '',
    firstName: p.nickname || id.firstName || '',
    avatar: id.avatar || p.avatar || '',
    phone,
    signedOutAt: 0,
  })
}

export const fullName = id => [id?.firstName, id?.lastName].filter(Boolean).join(' ').trim()

/** signed in = we know who this player is (phone verified, or a name picked) */
export function isSignedIn(id = getIdentity()) {
  return Boolean((id.phone && id.firstName) || id.firstName || id.nickname)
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
