'use client'
// components/ShareCard.jsx — generates a 1080x1920 Persian result card (Instagram-story size)
// drawn on canvas, then shareable via Web Share API / download / copy text.
import { useMemo, useState } from 'react'
import { faDigits, faNumber, heroTitle, shareText } from '@/lib/fa'

async function drawCard(payload) {
  await document.fonts.load('900 72px Vazirmatn').catch(() => {})
  await document.fonts.ready
  const W = 1080, H = 1920
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.direction = 'rtl'

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#45101D'); bg.addColorStop(0.5, '#2B0911'); bg.addColorStop(1, '#57121F')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  // red glow corners
  const glow = ctx.createRadialGradient(W * 0.85, 120, 40, W * 0.85, 120, 700)
  glow.addColorStop(0, 'rgba(214,40,66,0.5)'); glow.addColorStop(1, 'rgba(214,40,66,0)')
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H)

  // scattered 8-point stars pattern
  ctx.strokeStyle = 'rgba(231,184,91,0.16)'
  ctx.lineWidth = 3
  for (let i = 0; i < 14; i++) {
    const x = (i % 2 ? 140 : 940) + (Math.floor(i / 2) % 2 === 0 ? -60 : 60)
    const y = 240 + i * 118
    star(ctx, x, y, 26)
  }

  // gold frame
  ctx.strokeStyle = '#E7B85B'
  ctx.lineWidth = 6
  roundRect(ctx, 36, 36, W - 72, H - 72, 44)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(231,184,91,0.4)'
  ctx.lineWidth = 2
  roundRect(ctx, 56, 56, W - 112, H - 112, 32)
  ctx.stroke()

  ctx.textAlign = 'center'

  // campaign heading
  ctx.fillStyle = '#F5D9A0'
  ctx.font = '700 44px Vazirmatn'
  ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, 210)

  // title
  const g = ctx.createLinearGradient(0, 250, 0, 380)
  g.addColorStop(0, '#F8E2B0'); g.addColorStop(0.6, '#E7B85B'); g.addColorStop(1, '#C9963F')
  ctx.fillStyle = g
  ctx.font = '900 96px Vazirmatn'
  ctx.fillText('هفت‌خوان یلدا', W / 2, 350)

  ctx.font = '700 40px Vazirmatn'
  ctx.fillStyle = 'rgba(255,243,222,0.75)'
  ctx.fillText('نبرد قهرمانان', W / 2, 410)

  // pomegranate emblem
  drawPome(ctx, W / 2, 560, 130)

  // body text
  let y = 790
  ctx.fillStyle = '#FFF3DE'
  ctx.font = '700 46px Vazirmatn'
  if (payload.mode === 'family' && payload.ranks?.length) {
    ctx.fillText('نبرد خانوادگی به پایان رسید!', W / 2, y)
    y += 90
    ctx.font = '800 44px Vazirmatn'
    const top = payload.ranks.slice(0, 5)
    top.forEach(r => {
      ctx.fillStyle = r.rank === 1 ? '#E7B85B' : 'rgba(255,243,222,0.92)'
      ctx.font = `${r.rank === 1 ? 900 : 700} ${r.rank === 1 ? 52 : 46}px Vazirmatn`
      ctx.fillText(`${faDigits(r.rank)}. ${r.nickname} — ${faNumber(r.score)} امتیاز`, W / 2, y)
      y += 84
    })
    if (payload.nickname) {
      y += 6
      ctx.fillStyle = 'rgba(255,243,222,0.8)'
      ctx.font = '700 40px Vazirmatn'
      ctx.fillText(`کارت میزبان: ${payload.nickname}`, W / 2, y)
    }
  } else {
    ctx.fillText(`من در نبرد هفت‌خوان یلدا شرکت کردم!`, W / 2, y)
    y += 110
    // title chip
    ctx.fillStyle = 'rgba(231,184,91,0.14)'
    roundRect(ctx, W / 2 - 330, y - 56, 660, 92, 24)
    ctx.fill()
    ctx.strokeStyle = '#E7B85B'
    ctx.lineWidth = 3
    roundRect(ctx, W / 2 - 330, y - 56, 660, 92, 24)
    ctx.stroke()
    ctx.fillStyle = '#F5D9A0'
    ctx.font = '900 52px Vazirmatn'
    ctx.fillText(`🏆 عنوان: ${payload.title || heroTitle(payload.score || 0)}`, W / 2, y + 10)
    y += 130
    ctx.fillStyle = '#FFF3DE'
    ctx.font = '900 72px Vazirmatn'
    ctx.fillText(`⚔️ امتیاز: ${faNumber(payload.score || 0)}`, W / 2, y)
    y += 100
    ctx.fillStyle = 'rgba(255,243,222,0.85)'
    ctx.font = '700 44px Vazirmatn'
    ctx.fillText(payload.nickname ? `پهلوان: ${payload.nickname}` : '🔥 حالا نوبت توئه!', W / 2, y)
    y += 80
    ctx.fillText('بیا رکورد من رو بشکن!', W / 2, y)
  }

  // campaign url
  const url = payload.url || ''
  if (url) {
    ctx.fillStyle = 'rgba(255,243,222,0.6)'
    ctx.font = '600 36px Vazirmatn'
    ctx.fillText(url.replace(/^https?:\/\//, ''), W / 2, 1580)
  }

  // house signature
  ctx.strokeStyle = 'rgba(231,184,91,0.5)'
  ctx.lineWidth = 2
  ctx.beginPath(); ctx.moveTo(340, 1660); ctx.lineTo(W - 340, 1660); ctx.stroke()
  ctx.fillStyle = '#E7B85B'
  ctx.font = '900 56px Vazirmatn'
  ctx.font = '900 52px Vazirmatn'
  ctx.fillText('هفت‌خوان یلدا', W / 2, 1745)
  ctx.fillStyle = 'rgba(255,243,222,0.75)'
  ctx.font = '700 38px Vazirmatn'
  ctx.fillText('بازی. یادگیری. رشد', W / 2, 1800)

  return canvas.toDataURL('image/png')
}

function star(ctx, x, y, r) {
  ctx.beginPath()
  for (let a = 0; a < 8; a++) {
    const ang = (Math.PI / 4) * a
    const x1 = x + Math.cos(ang) * r
    const y1 = y + Math.sin(ang) * r
    const ang2 = ang + Math.PI / 8
    const x2 = x + Math.cos(ang2) * r * 0.42
    const y2 = y + Math.sin(ang2) * r * 0.42
    if (a === 0) ctx.moveTo(x1, y1)
    else ctx.lineTo(x1, y1)
    ctx.lineTo(x2, y2)
  }
  ctx.closePath()
  ctx.stroke()
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawPome(ctx, cx, cy, r) {
  // crown
  ctx.fillStyle = '#C9963F'
  ctx.beginPath()
  ctx.moveTo(cx - 22, cy - r * 0.78)
  ctx.lineTo(cx - 14, cy - r * 1.18)
  ctx.lineTo(cx - 6, cy - r * 0.9)
  ctx.lineTo(cx, cy - r * 1.26)
  ctx.lineTo(cx + 6, cy - r * 0.9)
  ctx.lineTo(cx + 14, cy - r * 1.18)
  ctx.lineTo(cx + 22, cy - r * 0.78)
  ctx.closePath()
  ctx.fill()
  // body
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r)
  g.addColorStop(0, '#F0506A'); g.addColorStop(0.55, '#D62842'); g.addColorStop(1, '#741629')
  ctx.fillStyle = g
  ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.92, r * 0.86, 0, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = '#E7B85B'; ctx.lineWidth = 5
  ctx.stroke()
  // seeds
  ctx.fillStyle = '#E4495C'
  ctx.strokeStyle = 'rgba(255,243,222,0.7)'
  ctx.lineWidth = 2
  const pts = [[0, -0.28], [-0.3, -0.05], [0.3, -0.05], [-0.16, 0.22], [0.16, 0.22], [0, 0.48], [-0.44, 0.26], [0.44, 0.26]]
  for (const [dx, dy] of pts) {
    ctx.beginPath()
    ctx.ellipse(cx + dx * r, cy + dy * r, r * 0.13, r * 0.13, 0, 0, Math.PI * 2)
    ctx.fill(); ctx.stroke()
  }
}

export default function ShareCard({ open, onClose, payload }) {
  const [imgUrl, setImgUrl] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  const text = useMemo(() => payload ? shareText(payload) : '', [payload])

  useMemo(() => {
    if (open && payload && !imgUrl) {
      setBusy(true)
      drawCard(payload).then(u => { setImgUrl(u); setBusy(false) }).catch(() => setBusy(false))
    }
  }, [open, payload])

  if (!open || !payload) return null

  const shareNative = async () => {
    try {
      let file = null
      if (imgUrl) {
        const blob = await (await fetch(imgUrl)).blob()
        file = new File([blob], 'shahnameh-baz.png', { type: 'image/png' })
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
    a.download = 'shahnameh-baz-result.png'
    a.click()
  }

  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="row between">
          <h3>کارت نتیجه یلدایی</h3>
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
