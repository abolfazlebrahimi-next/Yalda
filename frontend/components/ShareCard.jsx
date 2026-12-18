'use client'
// components/ShareCard.jsx — generates a 1080x1920 Persian result card (Instagram-story size)
// drawn on canvas, then shareable via Web Share API / download / copy text.
import { useEffect, useMemo, useState } from 'react'
import { shareText } from '@/lib/fa'
import { resolveAvatar } from '@/lib/avatars'
import { paintShareCard } from '@/lib/share-card'
import { paintRoyalCard } from '@/lib/share-card-royal'

/** load one of our local images for the canvas (same origin → no tainting) */
function loadImage(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null)
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

const isLocal = url => !url || /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i.test(url.replace(/^https?:\/\//, ''))

async function drawCard(payload) {
  // the card is drawn with the display face; make sure both fonts are ready
  await Promise.all([
    document.fonts.load('900 68px "Shoor Rounded"').catch(() => {}),
    document.fonts.load('900 30px "Shoor Rounded"').catch(() => {}),
    document.fonts.load('800 32px "Shoor Rounded"').catch(() => {}),
    document.fonts.load('600 30px Vazirmatn').catch(() => {}),
  ])
  await document.fonts.ready

  const W = 1080, H = 1920
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')

  const myAvatar = resolveAvatar(payload.avatar, payload.playerId || payload.me?.playerId)
  const rivalAvatar = payload.opponent ? resolveAvatar(payload.opponent.avatar, payload.opponent.playerId) : null

  const [logo, me, opponent, bg] = await Promise.all([
    loadImage('/art/logo.webp'),
    loadImage(myAvatar?.face),
    payload.opponent ? loadImage(rivalAvatar?.face) : null,
    // the ornamental burgundy frame; without it the card falls back to the light sheet
    loadImage('/art/share-bg.webp'),
  ])

  // never print localhost / 127.0.0.1 onto a shared image
  const host = String(payload.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '')
  const url = isLocal(host) ? '' : host

  if (bg) paintRoyalCard(ctx, W, H, { ...payload, url }, { bg, logo, me, opponent })
  else paintShareCard(ctx, W, H, { ...payload, url }, { logo, me, opponent })

  return canvas.toDataURL('image/png')
}

export default function ShareCard({ open, onClose, payload }) {
  const [imgUrl, setImgUrl] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  const text = useMemo(() => payload ? shareText(payload) : '', [payload])

  // draw once per payload (state is reset in the effect below, never during render)
  useEffect(() => {
    if (!open || !payload) { setImgUrl(null); setBusy(false); return }
    let alive = true
    setImgUrl(null)
    setBusy(true)
    drawCard(payload)
      .then(u => { if (alive) { setImgUrl(u); setBusy(false) } })
      .catch(() => { if (alive) setBusy(false) })
    return () => { alive = false }
  }, [open, payload])

  if (!open || !payload) return null

  const shareNative = async () => {
    try {
      let file = null
      if (imgUrl) {
        const blob = await (await fetch(imgUrl)).blob()
        file = new File([blob], 'haftkhan-yalda.png', { type: 'image/png' })
      }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text })
        return
      }
      if (navigator.share) {
        await navigator.share({ text, url: payload.url || undefined })
        return
      }
      await copyText()
    } catch { /* user cancelled */ }
  }

  const copyText = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2200) } catch {}
  }

  const download = () => {
    if (!imgUrl) return
    const a = document.createElement('a')
    a.href = imgUrl
    a.download = 'haftkhan-yalda-result.png'
    a.click()
  }

  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="row between">
          <h3>کارت نتیجه</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>بستن</button>
        </div>
        {busy && <p className="hint center-text">در حال آماده‌سازی کارت…</p>}
        {imgUrl && <img className="share-img" src={imgUrl} alt="کارت نتیجه هفت‌خوان یلدا" />}
        <div className="col mt-12">
          <button className="btn btn-gold btn-block" onClick={shareNative} disabled={busy}>اشتراک‌گذاری نتیجه</button>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={download} disabled={!imgUrl}>دانلود تصویر</button>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={copyText}>{copied ? 'کپی شد!' : 'کپی متن'}</button>
          </div>
          <p className="hint" style={{ fontSize: 11.5 }}>
            کارت را در استوری و پیام‌ها بفرست و دوستانت را به نبرد دعوت کن.
          </p>
        </div>
      </div>
    </div>
  )
}
