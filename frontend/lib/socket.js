'use client'
// lib/socket.js — socket.io singleton + React session hook (identity, reconnect, resume)
import { useEffect, useRef, useState, useCallback } from 'react'
import { io } from 'socket.io-client'
import { getIdentity, saveNickname, syncIdentity } from './identity'

// Same origin by default: Next.js rewrites /socket.io/* to the backend, so the
// browser never needs the backend host. Set NEXT_PUBLIC_SOCKET_URL only when the
// realtime server is exposed directly on another origin.
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || undefined

let _socket = null

export function getSocket() {
  if (!_socket) {
    _socket = io(SOCKET_URL, {
      path: process.env.NEXT_PUBLIC_SOCKET_PATH || '/socket.io',
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 700,
      reconnectionDelayMax: 5000,
      transports: ['polling', 'websocket'], // polling works through any proxy, then upgrades to websocket
      tryAllTransports: true,               // fall back instead of failing when an upgrade is blocked
    })
  }
  return _socket
}

export function closeSocket() {
  if (_socket) { _socket.disconnect(); _socket = null }
}

/**
 * Registers the persistent identity with the server and keeps the session alive.
 * Returns { socket, connected, resumedMatchId, resumedRoomCode, serverTimeOffset }.
 */
export function useSession() {
  const [connected, setConnected] = useState(false)
  const [resume, setResume] = useState({ matchId: null, roomCode: null })
  const offsetRef = useRef(0)
  const replacedRef = useRef(false)
  const [replaced, setReplaced] = useState(false)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const socket = getSocket()
    const identity = getIdentity()

    const register = () => {
      const id = getIdentity()
      socket.emit('session:register', {
        playerId: id.playerId,
        nickname: id.nickname || id.firstName || 'قهرمان بی‌نام',
        avatar: id.avatar || '',   // chosen face → server stores + echoes back in duels/leaderboard
      })
    }

    socket.on('connect', register)
    socket.on('disconnect', () => setConnected(false))
    socket.on('session:ok', (payload) => {
      offsetRef.current = (payload.serverTime || Date.now()) - Date.now()
      setConnected(true)
      setStats(payload.stats || null)
      setResume({ matchId: payload.resumedMatchId || null, roomCode: payload.resumedRoomCode || null })
      setReplaced(false)
      // the server may hand back a placeholder for a brand-new device — never let
      // that overwrite the name the player already picked on this device
      const PLACEHOLDERS = ['قهرمان بی‌نام', 'قهرمان بی نام', 'مهمان']
      if (payload.nickname
        && payload.nickname !== identity.nickname
        && !PLACEHOLDERS.includes(payload.nickname)
        && !identity.nickname) {
        saveNickname(payload.nickname)
      }
    })
    socket.on('session:replaced', () => { replacedRef.current = true; setReplaced(true); socket.disconnect() })
    socket.on('session:error', () => {})

    // account sync (once per page load): when the phone re-keys this device to
    // its canonical player, register again so the session follows the account
    syncIdentity().then((id) => {
      if (id && id.playerId && id.playerId !== identity.playerId) register()
    }).catch(() => {})

    if (!socket.connected) socket.connect()
    else register()

    return () => {
      socket.off('connect', register)
      socket.off('disconnect')
      socket.off('session:ok')
      socket.off('session:replaced')
      socket.off('session:error')
    }
  }, [])

  const emit = useCallback((event, payload, ack) => {
    const socket = getSocket()
    if (typeof payload === 'function') { socket.emit(event, undefined, payload); return }
    if (ack) socket.emit(event, payload, ack)
    else socket.emit(event, payload)
  }, [])

  return { socket: _socket, emit, connected, resume, offsetRef, replaced, stats }
}
