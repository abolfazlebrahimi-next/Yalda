'use client'
// lib/site.js — the public address that goes onto shared cards.
// Local development (localhost / 127.0.0.1) is never printed: a card that says
// "localhost:3000" is useless to whoever receives it.

const LOCAL = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i

export const isLocalHost = host => !host || LOCAL.test(String(host).replace(/^https?:\/\//, '').replace(/\/$/, ''))

/** NEXT_PUBLIC_SITE_URL → server-provided URL → browser origin, in that order */
export function siteUrl(serverUrl = '') {
  const env = (process.env.NEXT_PUBLIC_SITE_URL || '').trim()
  if (env) return env.replace(/\/+$/, '')
  const given = String(serverUrl || '').replace(/\/+$/, '')
  if (given && !isLocalHost(given)) return given
  if (typeof window !== 'undefined') {
    const origin = window.location.origin
    if (!isLocalHost(origin)) return origin
  }
  return ''
}
