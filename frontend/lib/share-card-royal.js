// lib/share-card-royal.js — the result card on the ornamental burgundy & gold
// frame: same information as lib/share-card.js, dressed in gold on deep wine so
// it matches the poster the campaign is using.
//
// Plain canvas 2D, no framework: the same code runs in a Node harness for
// screenshots and in the browser for the share sheet.

const CREAM = '#F6E8C9'
const CREAM_DIM = '#D9C49B'
const GOLD = '#D8B26A'
const GOLD_BRIGHT = '#F2D699'
const GOLD_DEEP = '#A97F3C'
const WINE = '#3B0A0E'
const VEIL = 'rgba(26,3,5,0.55)'

const FA = '۰۱۲۳۴۵۶۷۸۹'
const faDigits = v => String(v ?? '').replace(/[0-9]/g, d => FA[Number(d)])
const faNumber = v => faDigits(String(Math.round(Number(v) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '٬'))

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

/** gold hairline with a soft inner glow — the frame's own language */
function goldStroke(ctx, width = 2, alpha = 1) {
  ctx.lineWidth = width
  ctx.strokeStyle = alpha === 1 ? GOLD : `rgba(216,178,106,${alpha})`
  ctx.stroke()
}

function pill(ctx, cx, cy, w, h, fill, stroke) {
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2)
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke() }
}

function chip(ctx, cx, cy, text, { font = '800 30px "Shoor Rounded"', pad = 44, color = GOLD_BRIGHT } = {}) {
  ctx.font = font
  const w = ctx.measureText(text).width + pad * 2
  pill(ctx, cx, cy, w, 72, 'rgba(24,3,5,0.42)', GOLD)
  ctx.fillStyle = color
  ctx.fillText(text, cx, cy + 11)
}

/** cut-out character inside a gold frame */
function portrait(ctx, x, y, size, player, { winner = false, label = '' } = {}) {
  const r = 34
  roundRect(ctx, x, y, size, size, r)
  ctx.fillStyle = 'rgba(24,3,5,0.55)'
  ctx.fill()
  ctx.lineWidth = winner ? 5 : 2
  ctx.strokeStyle = winner ? GOLD_BRIGHT : 'rgba(216,178,106,0.55)'
  ctx.stroke()

  const img = player?.image
  if (img) {
    const box = size - 34
    const iw = img.width || box
    const ih = img.height || box
    const scale = Math.min(box / iw, box / ih)
    const w = iw * scale
    const h = ih * scale
    ctx.save()
    roundRect(ctx, x + 7, y + 7, size - 14, size - 14, r - 10)
    ctx.clip()
    ctx.drawImage(img, x + (size - w) / 2, y + size - h - 10, w, h)
    ctx.restore()
  }

  ctx.textAlign = 'center'
  const cx = x + size / 2
  if (player?.nickname) {
    ctx.fillStyle = CREAM
    ctx.font = '800 30px "Shoor Rounded"'
    ctx.fillText(player.nickname, cx, y + size + 46)
  }
  if (player?.score !== undefined && player?.score !== null) {
    ctx.fillStyle = CREAM_DIM
    ctx.font = '700 26px "Shoor Rounded"'
    ctx.fillText(`${faNumber(player.score)} امتیاز`, cx, y + size + 86)
  }
  if (label) {
    ctx.fillStyle = winner ? GOLD_BRIGHT : CREAM_DIM
    ctx.font = '700 23px "Shoor Rounded"'
    ctx.fillText(label, cx, y + size + 124)
  }
}

function statCell(ctx, x, y, w, h, value, label, accent) {
  roundRect(ctx, x, y, w, h, 22)
  ctx.fillStyle = 'rgba(24,3,5,0.45)'
  ctx.fill()
  goldStroke(ctx, 2, 0.5)
  ctx.textAlign = 'center'
  ctx.fillStyle = accent || CREAM
  ctx.font = '900 42px "Shoor Rounded"'
  ctx.fillText(value, x + w / 2, y + h / 2 + 4)
  ctx.fillStyle = CREAM_DIM
  ctx.font = '600 22px Vazirmatn'
  ctx.fillText(label, x + w / 2, y + h - 14)
}

/**
 * the frame has its own footer plaque at the bottom edge; ours is drawn exactly
 * on top of it so the card carries our brand instead of anyone else's.
 */
function brandBadge(ctx, W, H, text) {
  const cy = H - 64
  const w = 520
  const h = 112
  const x = W / 2 - w / 2

  roundRect(ctx, x, cy - h / 2, w, h, h / 2)
  ctx.fillStyle = 'rgba(22,3,3,0.98)'
  ctx.fill()
  goldStroke(ctx, 3, 0.95)
  ctx.save()
  roundRect(ctx, x + 7, cy - h / 2 + 7, w - 14, h - 14, (h - 14) / 2)
  goldStroke(ctx, 1.2, 0.5)
  ctx.restore()

  /* small diamonds instead of a glyph: identical in every browser */
  const diamond = (dx, dy, r) => {
    ctx.beginPath()
    ctx.moveTo(dx, dy - r)
    ctx.lineTo(dx + r, dy)
    ctx.lineTo(dx, dy + r)
    ctx.lineTo(dx - r, dy)
    ctx.closePath()
    ctx.fillStyle = GOLD
    ctx.fill()
  }
  diamond(x + 44, cy, 9)
  diamond(x + w - 44, cy, 9)

  ctx.fillStyle = GOLD_BRIGHT
  ctx.font = '900 30px "Shoor Rounded"'
  ctx.fillText(text, W / 2, cy + 11)
}

/**
 * paint the royal card.
 * payload: { mode, nickname, score, title, url, me, opponent, myResult, ranks }
 * assets:  { bg, logo, me, opponent }
 */
export function paintRoyalCard(ctx, W, H, payload = {}, assets = {}) {
  ctx.direction = 'rtl'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  /* ---------------- the supplied frame ---------------- */
  if (assets.bg) {
    const bg = assets.bg
    const scale = Math.max(W / bg.width, H / bg.height)
    const bw = bg.width * scale
    const bh = bg.height * scale
    ctx.drawImage(bg, (W - bw) / 2, (H - bh) / 2, bw, bh)
  } else {
    ctx.fillStyle = WINE
    ctx.fillRect(0, 0, W, H)
  }

  /* a soft veil so text stays readable over the velvet texture */
  const veil = ctx.createLinearGradient(0, 0, 0, H)
  veil.addColorStop(0, 'rgba(20,2,4,0.30)')
  veil.addColorStop(0.42, 'rgba(20,2,4,0.46)')
  veil.addColorStop(0.62, 'rgba(20,2,4,0.30)')
  veil.addColorStop(1, 'rgba(20,2,4,0.55)')
  ctx.fillStyle = veil
  ctx.fillRect(0, 0, W, H)

  const isFamily = payload.mode === 'family' && Array.isArray(payload.ranks) && payload.ranks.length > 0

  /* ---------------- brand row ----------------
     logo pinned to the right edge, text block clearly to its left —
     the old coordinates put the name/slogan on top of the logo */
  const logo = assets.logo
  let brandTextRight = W - 64
  if (logo) {
    const box = 62
    const scale = Math.min(box / logo.width, box / logo.height)
    const lw = logo.width * scale
    const lh = logo.height * scale
    ctx.drawImage(logo, W - 64 - lw, 246 - lh / 2, lw, lh)
    brandTextRight = W - 64 - lw - 26
  }
  ctx.textAlign = 'right'
  ctx.fillStyle = GOLD_BRIGHT
  ctx.font = '900 44px "Shoor Rounded"'
  ctx.fillText('هفت‌خوان یلدا', brandTextRight, 236)
  ctx.fillStyle = CREAM_DIM
  ctx.font = '500 25px Vazirmatn'
  ctx.fillText('بازی. یادگیری. رشد', brandTextRight, 276)

  ctx.textAlign = 'center'
  pill(ctx, 236, 246, 300, 58, 'rgba(24,3,5,0.4)', GOLD)
  ctx.fillStyle = CREAM
  ctx.font = '700 21px "Shoor Rounded"'
  ctx.fillText('شب یلدا ۱۴۰۵', 236, 253)

  /* ---------------- kicker ---------------- */
  ctx.fillStyle = GOLD
  ctx.font = '800 30px "Shoor Rounded"'
  ctx.fillText(isFamily ? 'نتیجهٔ اتاق خانوادگی' : 'کارنامهٔ نبرد', W / 2, 368)

  let inviteY = 1524

  if (!isFamily) {
    /* ---------------- duelists ---------------- */
    const size = 252
    const gap = 104
    const myX = W / 2 + gap / 2
    const opX = W / 2 - gap / 2 - size
    const y = 396
    const win = payload.myResult === 'win'
    const draw = payload.myResult === 'draw'
    const lose = payload.myResult === 'loss'

    portrait(ctx, myX, y, size, { nickname: payload.me?.nickname || payload.nickname, score: payload.me?.score ?? payload.score, image: assets.me },
      { winner: win, label: win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده' })
    if (payload.opponent?.nickname) {
      portrait(ctx, opX, y, size, { ...payload.opponent, image: assets.opponent }, { winner: lose && !draw, label: lose && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده' })
    }

    pill(ctx, W / 2, y + size / 2, 88, 88, '#2A0709', GOLD)
    ctx.fillStyle = GOLD_BRIGHT
    ctx.font = '900 30px "Shoor Rounded"'
    ctx.fillText('VS', W / 2, y + size / 2 + 10)

    /* ---------------- headline ---------------- */
    const headline = win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : lose ? 'کارنامهٔ تو' : 'کارنامهٔ تو'
    ctx.fillStyle = CREAM
    ctx.font = '900 64px "Shoor Rounded"'
    ctx.fillText(headline, W / 2, 862)
    ctx.fillStyle = CREAM_DIM
    ctx.font = '500 27px Vazirmatn'
    const who = payload.me?.nickname || payload.nickname || 'پهلوان'
    // the line must tell the truth: only a win may claim the battle
    const subline = win
      ? `${who} جان، این نبرد از آنِ تو شد.`
      : draw
        ? 'دو پهلوان هم‌سنگ بودید؛ امتیازها نصف شد.'
        : lose
          ? `${who} جان، این نبرد به حریف رسید؛ دوباره برخیز!`
          : 'نتیجهٔ این نبرد'
    ctx.fillText(subline, W / 2, 908)

    /* ---------------- score ---------------- */
    ctx.fillStyle = GOLD_BRIGHT
    ctx.font = '900 130px "Shoor Rounded"'
    ctx.fillText(faNumber(payload.score || 0), W / 2, 1046)
    ctx.fillStyle = CREAM_DIM
    ctx.font = '600 27px Vazirmatn'
    ctx.fillText('امتیاز', W / 2, 1086)

    /* ---------------- stat cells ---------------- */
    const cellW = 220, cellH = 104, cellGap = 24
    const cellsY = 1110
    const totalW = cellW * 3 + cellGap * 2
    const startX = (W - totalW) / 2
    const stats = [
      [faNumber(payload.me?.correct ?? 0), 'درست', GOLD_BRIGHT],
      [faNumber(payload.me?.wrong ?? 0), 'غلط', '#E7A0A4'],
      [faNumber(payload.me?.unanswered ?? 0), 'بی‌پاسخ', CREAM_DIM],
    ]
    stats.forEach(([v, k, accent], i) => statCell(ctx, startX + i * (cellW + cellGap), cellsY, cellW, cellH, v, k, accent))

    chip(ctx, W / 2, cellsY + cellH + 62, `عنوان: ${payload.title || 'نوآموز میدان'}`)
  } else {
    /* ---------------- family ranking ---------------- */
    let ry = 452
    payload.ranks.slice(0, 5).forEach(r => {
      const first = r.rank === 1
      roundRect(ctx, 176, ry - 42, W - 352, 84, 24)
      ctx.fillStyle = first ? 'rgba(60,30,6,0.55)' : 'rgba(24,3,5,0.42)'
      ctx.fill()
      ctx.lineWidth = first ? 3 : 2
      ctx.strokeStyle = first ? GOLD_BRIGHT : 'rgba(216,178,106,0.45)'
      ctx.stroke()
      ctx.textAlign = 'right'
      ctx.fillStyle = first ? GOLD_BRIGHT : CREAM
      ctx.font = `${first ? 900 : 700} 34px "Shoor Rounded"`
      ctx.fillText(`${faDigits(r.rank)}. ${r.nickname}`, W - 232, ry + 12)
      ctx.textAlign = 'left'
      ctx.fillStyle = CREAM_DIM
      ctx.font = '700 28px "Shoor Rounded"'
      ctx.fillText(`${faNumber(r.score)} امتیاز`, 232, ry + 12)
      ctx.textAlign = 'center'
      ry += 104
    })

    const artSize = payload.ranks.length >= 5 ? 240 : 292
    const artY = ry + 22
    portrait(ctx, W / 2 - artSize / 2, artY, artSize, { nickname: payload.nickname, score: payload.score, image: assets.me },
      { winner: true, label: 'کارت تو' })
    /* the frame's own divider sits at ~1400: the invite block lives below it */
    inviteY = 1524
  }

  /* ---------------- invite ---------------- */
  ctx.textAlign = 'center'
  ctx.fillStyle = GOLD
  ctx.font = '800 32px "Shoor Rounded"'
  ctx.fillText('شب یلدا، وقت قهرمان شدنه!', W / 2, inviteY)

  ctx.fillStyle = CREAM
  ctx.font = '800 36px "Shoor Rounded"'
  ctx.fillText('بیا رکورد من رو بشکن!', W / 2, inviteY + 66)

  /* the invite-link slot: a framed box under the call-to-action.
     با لینک، خودِ آدرس داخل باکس می‌نشیند؛ بدون لینک، متن ریز جای خالی را نشان می‌دهد */
  const inviteUrl = String(payload.url || '')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')
    .replace(/^www\./, '')

  const slotY = inviteY + 96
  const slotH = 126
  const slotX = 240
  const slotW = W - slotX * 2
  roundRect(ctx, slotX, slotY, slotW, slotH, 30)
  ctx.fillStyle = 'rgba(24,3,5,0.45)'
  ctx.fill()
  goldStroke(ctx, 2.5, 0.85)
  roundRect(ctx, slotX + 6, slotY + 6, slotW - 12, slotH - 12, 24)
  goldStroke(ctx, 1.2, 0.4)

  if (inviteUrl) {
    ctx.fillStyle = CREAM
    ctx.font = '700 30px Vazirmatn'
    ctx.fillText(inviteUrl, W / 2, slotY + slotH / 2 + 11)
  } else {
    ctx.fillStyle = 'rgba(217,196,155,0.62)'
    ctx.font = '600 22px Vazirmatn'
    ctx.fillText('محل درج لینک شما', W / 2, slotY + slotH / 2 + 8)
  }

  brandBadge(ctx, W, H, 'هفت‌خوان یلدا')

  return { W, H }
}
