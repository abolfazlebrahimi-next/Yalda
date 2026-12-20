'use client'

import { useEffect, useRef } from 'react'

export const AUDIO_SETTINGS_KEY = 'yalda.audio.settings.v1'
export const AUDIO_SETTINGS_EVENT = 'yalda-audio-settings'
export const AUDIO_DEFAULTS = { music: true, buttons: true }

export function readAudioSettings() {
  try {
    const raw = window.localStorage.getItem(AUDIO_SETTINGS_KEY)
    return raw ? { ...AUDIO_DEFAULTS, ...JSON.parse(raw) } : AUDIO_DEFAULTS
  } catch { return AUDIO_DEFAULTS }
}

export function writeAudioSettings(settings) {
  const next = { ...AUDIO_DEFAULTS, ...settings }
  try { window.localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(next)) } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent(AUDIO_SETTINGS_EVENT, { detail: next }))
  return next
}

function playButtonTick() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return
  const context = new AudioContextClass()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(660, context.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(520, context.currentTime + 0.045)
  gain.gain.setValueAtTime(0.0001, context.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.07)
  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start()
  oscillator.stop(context.currentTime + 0.075)
  oscillator.onended = () => context.close().catch(() => {})
}

export default function SoundManager() {
  const audioRef = useRef(null)
  const playedRef = useRef(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.04

    const syncMusic = settings => {
      if (settings.music) {
        audio.play().catch(() => {})
      } else {
        audio.pause()
        audio.currentTime = 0
      }
    }
    const onSettings = event => syncMusic(event.detail || readAudioSettings())
    const onUserGesture = event => {
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('[data-no-button-sound]')) return
      const settings = readAudioSettings()
      if (settings.music && audio.paused) audio.play().catch(() => {})
      if (settings.buttons && target?.closest('button, a[href], [role="button"]')) playButtonTick()
    }
    window.addEventListener(AUDIO_SETTINGS_EVENT, onSettings)
    document.addEventListener('click', onUserGesture, true)
    // Browsers may block autoplay until a user gesture; the global click handler retries.
    if (!playedRef.current) {
      playedRef.current = true
      syncMusic(readAudioSettings())
    }
    return () => {
      window.removeEventListener(AUDIO_SETTINGS_EVENT, onSettings)
      document.removeEventListener('click', onUserGesture, true)
    }
  }, [])

  return (
    <audio
      ref={audioRef}
      src="/musics/3Tar%20Ahmad%20Abedi%20-%20Avaz%20Aboatta.mp3"
      loop
      preload="none"
      aria-hidden="true"
    />
  )
}
