// lib/share-card.js — draws the result card (1080×1920) in the same light
// red/green language as the app: paper background, white sheet, framed cut-out
// characters, Shoor Rounded titles.
//
// Deliberately framework-free (plain canvas 2D calls) so the very same code can
// be rendered in a test harness and screenshotted outside the browser.

const PAPER = '#F6F3EC'
const SHEET = '#FFFFFF'
const INK = '#1A1B18'
const INK_SOFT = '#7A7568'
const LINE = '#ECE6D8'
const RED = '#C4303F'
const RED_DEEP = '#96202D'
const GREEN = '#1E7A4F'
const MINT = '#E4F1E9'
const AMBER = '#E9A93C'

const FA = '۰۱۲۳۴۵۶۷۸۹'
const faDigits = v => String(v ?? '').replace(/[0-9]/g, d => FA[Number(d)])
const faNumber = v => faDigits(String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'))

/** eight-point star, the app's ornament */
function star(ctx, x, y, r, stroke) {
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
  ctx.strokeStyle = stroke
  ctx.lineWidth = 2.5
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

function pill(ctx, cx, cy, w, h, fill, stroke) {
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2)
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke() }
}

function chip(ctx, cx, cy, text, { fill = MINT, color = GREEN, font = '800 30px "Shoor Rounded"', pad = 46 } = {}) {
  ctx.font = font
  const w = ctx.measureText(text).width + pad * 2
  pill(ctx, cx, cy, w, 74, fill, null)
  ctx.fillStyle = color
  ctx.fillText(text, cx, cy + 11)
}

/** a cut-out character inside a visible frame — same idea as the result sheet */
function duelist(ctx, x, y, size, player, { winner = false, label = '' } = {}) {
  const r = 44
  roundRect(ctx, x, y, size, size, r)
  ctx.fillStyle = '#FFFDF8'
  ctx.fill()
  ctx.lineWidth = winner ? 5 : 2
  ctx.strokeStyle = winner ? GREEN : LINE
  ctx.stroke()

  const img = player?.image
  if (img) {
    const box = size - 40
    const iw = img.width || box
    const ih = img.height || box
    const scale = Math.min(box / iw, box / ih)
    const w = iw * scale
    const h = ih * scale
    ctx.save()
    roundRect(ctx, x + 8, y + 8, size - 16, size - 16, r - 12)
    ctx.clip()
    ctx.drawImage(img, x + (size - w) / 2, y + size - h - 12, w, h)
    ctx.restore()
  }

  ctx.textAlign = 'center'
  const cx = x + size / 2
  if (player?.nickname) {
    ctx.fillStyle = INK
    ctx.font = '800 32px "Shoor Rounded"'
    ctx.fillText(player.nickname, cx, y + size + 52)
  }
  if (player?.score !== undefined && player?.score !== null) {
    ctx.fillStyle = INK_SOFT
    ctx.font = '700 30px "Shoor Rounded"'
    ctx.fillText(`${faNumber(player.score)} امتیاز`, cx, y + size + 96)
  }
  if (label) {
    ctx.fillStyle = winner ? GREEN : INK_SOFT
    ctx.font = '700 24px "Shoor Rounded"'
    ctx.fillText(label, cx, y + size + 136)
  }
}

function statCell(ctx, x, y, w, h, value, label, accent) {
  roundRect(ctx, x, y, w, h, 26)
  ctx.fillStyle = '#FFFDF8'
  ctx.fill()
  ctx.strokeStyle = LINE
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.textAlign = 'center'
  ctx.fillStyle = accent || INK
  ctx.font = '900 46px "Shoor Rounded"'
  ctx.fillText(value, x + w / 2, y + 58)
  ctx.fillStyle = INK_SOFT
  ctx.font = '600 24px Vazirmatn'
  ctx.fillText(label, x + w / 2, y + 94)
}

/**
 * paints the whole card.
 * payload: { mode, nickname, score, title, url, me, opponent, myResult, ranks }
 * assets:  { logo, me, opponent }  — decoded images (may be null)
 */
export function paintShareCard(ctx, W, H, payload = {}, assets = {}) {
  ctx.direction = 'rtl'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  /* ---------------- background ---------------- */
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, W, H)
  const top = ctx.createLinearGradient(0, 0, 0, H * 0.5)
  top.addColorStop(0, '#FBEDE9')
  top.addColorStop(1, 'rgba(246,243,236,0)')
  ctx.fillStyle = top
  ctx.fillRect(0, 0, W, H * 0.5)

  const spots = [[120, 300], [960, 220], [90, 900], [1000, 1020], [150, 1640], [930, 1620]]
  for (const [x, y] of spots) star(ctx, x, y, 34, 'rgba(196,48,63,0.12)')

  /* ---------------- white sheet ---------------- */
  roundRect(ctx, 54, 54, W - 108, H - 108, 56)
  ctx.fillStyle = SHEET
  ctx.fill()
  ctx.strokeStyle = LINE
  ctx.lineWidth = 2
  ctx.stroke()

  /* ---------------- brand row ----------------
     logo pinned to the right edge, text block clearly to its left */
  const logo = assets.logo
  let brandTextRight = W - 56
  if (logo) {
    const box = 70
    const scale = Math.min(box / logo.width, box / logo.height)
    const lw = logo.width * scale
    const lh = logo.height * scale
    ctx.drawImage(logo, W - 56 - lw, 148 - lh / 2, lw, lh)
    brandTextRight = W - 56 - lw - 24
  }
  ctx.textAlign = 'right'
  ctx.fillStyle = INK
  ctx.font = '900 44px "Shoor Rounded"'
  ctx.fillText('هفت‌خوان یلدا', brandTextRight, 150)
  ctx.fillStyle = INK_SOFT
  ctx.font = '500 26px Vazirmatn'
  ctx.fillText('بازی. یادگیری. رشد', brandTextRight, 190)

  ctx.textAlign = 'center'
  pill(ctx, 232, 158, 250, 66, PAPER, LINE)
  ctx.fillStyle = INK_SOFT
  ctx.font = '700 24px "Shoor Rounded"'
  ctx.fillText('شب یلدا ۱۴۰۵', 232, 167)

  ctx.fillStyle = 'rgba(122,117,104,0.35)'
  ctx.fillRect(120, 240, W - 240, 2)

  /* ---------------- kicker ---------------- */
  ctx.fillStyle = GREEN
  ctx.font = '800 30px "Shoor Rounded"'
  ctx.fillText(payload.mode === 'family' ? 'نتیجهٔ اتاق خانوادگی' : 'کارنامهٔ نبرد', W / 2, 316)

  const isFamily = payload.mode === 'family' && Array.isArray(payload.ranks) && payload.ranks.length > 0

  if (!isFamily) {
    /* ---------------- the two duelists ---------------- */
    const size = 300
    const gap = 120
    const myX = W / 2 + gap / 2
    const opX = W / 2 - gap / 2 - size
    const y = 340
    const win = payload.myResult === 'win'
    const draw = payload.myResult === 'draw'
    const lose = payload.myResult === 'loss'

    duelist(ctx, myX, y, size, { nickname: payload.me?.nickname || payload.nickname, score: payload.me?.score ?? payload.score, image: assets.me }, { winner: win, label: win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده' })
    if (payload.opponent?.nickname) {
      duelist(ctx, opX, y, size, { nickname: payload.opponent.nickname, score: payload.opponent.score, image: assets.opponent }, { winner: lose && !draw, label: lose && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده' })
    }

    pill(ctx, W / 2, y + size / 2, 96, 96, INK, null)
    ctx.fillStyle = '#fff'
    ctx.font = '900 32px "Shoor Rounded"'
    ctx.fillText('VS', W / 2, y + size / 2 + 11)
  } else {
    /* ---------------- family ranking ---------------- */
    let ry = 400
    payload.ranks.slice(0, 5).forEach(r => {
      const first = r.rank === 1
      roundRect(ctx, 150, ry - 44, W - 300, 88, 26)
      ctx.fillStyle = first ? '#FDF3DF' : '#FFFDF8'
      ctx.fill()
      ctx.strokeStyle = first ? AMBER : LINE
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.textAlign = 'right'
      ctx.fillStyle = first ? '#8A5B14' : INK
      ctx.font = `${first ? 900 : 700} 34px "Shoor Rounded"`
      ctx.fillText(`${faDigits(r.rank)}. ${r.nickname}`, W - 210, ry + 12)
      ctx.textAlign = 'left'
      ctx.fillStyle = INK_SOFT
      ctx.font = '700 30px "Shoor Rounded"'
      ctx.fillText(`${faNumber(r.score)} امتیاز`, 210, ry + 12)
      ctx.textAlign = 'center'
      ry += 108
    })
  }

  /* ---------------- headline ---------------- */
  const win = payload.myResult === 'win'
  const draw = payload.myResult === 'draw'
  const lose = payload.myResult === 'loss'
  const title = isFamily ? 'اتاق خانوادگی' : win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : lose ? 'کارنامهٔ تو' : 'کارنامهٔ تو'
  const sub = isFamily
    ? 'رتبه‌های نهایی این شب یلدا'
    : win ? `${payload.me?.nickname || payload.nickname || 'پهلوان'} جان، این نبرد از آنِ تو شد.`
      : draw ? 'دو پهلوان هم‌سنگ بودید؛ امتیازها نصف شد.'
        : 'پهلوان واقعی از شکست نمی‌ترسد؛ دوباره برخیز!'

  const rowsEnd = 400 + Math.min(payload.ranks?.length || 0, 5) * 108
  const headY = isFamily ? rowsEnd + 60 : 880
  if (!isFamily) {
    ctx.fillStyle = INK
    ctx.font = '900 68px "Shoor Rounded"'
    ctx.fillText(title, W / 2, headY)
    ctx.fillStyle = INK_SOFT
    ctx.font = '500 30px Vazirmatn'
    ctx.fillText(sub, W / 2, headY + 58)
  }

  /* ---------------- score + stats ---------------- */
  if (!isFamily) {
    ctx.fillStyle = RED_DEEP
    ctx.font = '900 150px "Shoor Rounded"'
    ctx.fillText(faNumber(payload.score || 0), W / 2, headY + 230)
    ctx.fillStyle = INK_SOFT
    ctx.font = '600 30px Vazirmatn'
    ctx.fillText('امتیاز', W / 2, headY + 276)

    const cellsY = headY + 316
    const cellW = 240, cellH = 116, gap = 24
    const totalW = cellW * 3 + gap * 2
    const startX = (W - totalW) / 2
    const me = payload.me || {}
    statCell(ctx, startX, cellsY, cellW, cellH, faDigits(me.correct ?? 0), 'درست', GREEN)
    statCell(ctx, startX + cellW + gap, cellsY, cellW, cellH, faDigits(me.wrong ?? 0), 'غلط', RED)
    statCell(ctx, startX + (cellW + gap) * 2, cellsY, cellW, cellH, faDigits(me.unanswered ?? 0), 'بی‌پاسخ')

    chip(ctx, W / 2, cellsY + cellH + 66, `عنوان: ${payload.title || 'نوآموز میدان'}`, { fill: '#FDF3DF', color: '#8A5B14' })
  }

  /* family: the host's own character sits under the table */
  let familyArtEnd = headY
  if (isFamily) {
    const size = (payload.ranks?.length || 0) >= 5 ? 244 : 288
    const artY = headY + 8
    duelist(ctx, W / 2 - size / 2, artY, size, {
      nickname: payload.nickname,
      score: payload.score,
      image: assets.me,
    }, { winner: true, label: 'کارت تو' })
    familyArtEnd = artY + size + 170
  }

  /* ---------------- campaign line ---------------- */
  const inviteY = isFamily ? familyArtEnd + 40 : 1470
  ctx.fillStyle = AMBER
  ctx.font = '800 34px "Shoor Rounded"'
  ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, inviteY)

  /* ---------------- invite + url ---------------- */
  ctx.fillStyle = INK
  ctx.font = '800 38px "Shoor Rounded"'
  ctx.fillText('بیا رکورد من رو بشکن!', W / 2, inviteY + 78)

  // the real address of this site (never a third-party domain)
  const inviteUrl = String(payload.url || '')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')
    .replace(/^www\./, '')

  /* جعبهٔ لینک دعوت: با لینک، آدرس داخل آن می‌نشیند؛ بدون لینک، متن ریز جای خالی را نشان می‌دهد */
  const slotY = inviteY + 100
  const slotH = 70
  const slotX = 240
  const slotW = W - slotX * 2
  roundRect(ctx, slotX, slotY, slotW, slotH, 24)
  ctx.fillStyle = '#FFFDF8'
  ctx.fill()
  ctx.strokeStyle = LINE
  ctx.lineWidth = 2
  ctx.stroke()

  if (inviteUrl) {
    ctx.fillStyle = INK
    ctx.font = '700 26px Vazirmatn'
    ctx.fillText(inviteUrl, W / 2, slotY + slotH / 2 + 9)
  } else {
    ctx.fillStyle = INK_SOFT
    ctx.font = '600 20px Vazirmatn'
    ctx.fillText('محل درج لینک شما', W / 2, slotY + slotH / 2 + 7)
  }

  /* ---------------- footer ---------------- */
  ctx.fillStyle = LINE
  ctx.fillRect(200, 1656, W - 400, 2)

  if (logo) {
    const box = 44
    const scale = Math.min(box / logo.width, box / logo.height)
    const lw = logo.width * scale
    const lh = logo.height * scale
    ctx.drawImage(logo, W / 2 - lw / 2, 1704, lw, lh)
  }
  ctx.fillStyle = RED_DEEP
  ctx.font = '900 40px "Shoor Rounded"'
  ctx.fillText('هفت‌خوان یلدا', W / 2, 1798)
  ctx.fillStyle = INK_SOFT
  ctx.font = '500 26px Vazirmatn'
  ctx.fillText('بازی. یادگیری. رشد', W / 2, 1838)

  return { W, H }
}
