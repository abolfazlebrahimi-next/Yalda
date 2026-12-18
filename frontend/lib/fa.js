// lib/fa.js — Persian display helpers (client + safe server use)

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
export function faDigits(input) {
  const s = String(input ?? '')
  return s.replace(/\d/g, d => FA_DIGITS[Number(d)])
}
export function faNumber(n) {
  return faDigits(Number(n ?? 0).toLocaleString('en-US')).replace(/,/g, '٬')
}

export const DIFFICULTY_LABELS = { easy: 'آسان', medium: 'متوسط', hard: 'سخت' }
export const DIFFICULTY_CLASS = { easy: 'diff-easy', medium: 'diff-medium', hard: 'diff-hard' }

export const CATEGORY_LIST = [
  'رستم و سهراب', 'هفت‌خوان رستم', 'زال و سیمرغ', 'سیاوش', 'اسفندیار', 'فریدون',
  'ضحاک', 'جمشید', 'کیومرث', 'شخصیت‌های شاهنامه', 'نبردها و داستان‌های حماسی', 'اسب‌ها و موجودات افسانه‌ای',
]

// playful heroic titles by score (duel max ≈ 1300)
/** هفت‌خوان: هر پرسش یک «خان» است */
export const KHAN_ORDINALS = ['اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم', 'هفتم']

/** «خان سوم» — index is 0-based */
export function khanLabel(index) {
  const word = KHAN_ORDINALS[index] || faDigits(index + 1)
  return `خان ${word}`
}

export function heroTitle(score) {
  const s = Number(score) || 0
  if (s >= 1150) return 'قهرمان شاهنامه'
  if (s >= 950) return 'جسور چو رستم'
  if (s >= 750) return 'پهلوان دانا'
  if (s >= 500) return 'سوار دلیر'
  if (s >= 250) return 'سرباز سپاه'
  return 'نوآموز میدان'
}

export function formatDuration(ms) {
  const total = Math.max(0, Math.round((Number(ms) || 0) / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return m > 0 ? `${faDigits(m)} دقیقه و ${faDigits(s)} ثانیه` : `${faDigits(s)} ثانیه`
}

export function initialsOf(nickname) {
  const t = String(nickname || '').trim()
  return t ? t.slice(0, 1) : '؟'
}

export function normalizeFaCode(s) {
  // Persian digits typed into room codes -> Latin
  return faToEn(s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
}
export function faToEn(s) {
  return String(s ?? '')
    .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
}

export function shareText({ mode, score, title, url, ranks, myResult, opponent }) {
  const link = url ? '\n' + url : ''
  const tail = '\n\nبیا رکورد من رو بشکن!' + link + '\nهفت‌خوان یلدا | بازی. یادگیری. رشد'

  if (mode === 'family' && Array.isArray(ranks) && ranks.length) {
    const lines = ranks.slice(0, 3)
      .map(r => faDigits(r.rank) + '. ' + r.nickname + ' — ' + faNumber(r.score) + ' امتیاز')
      .join('\n')
    return 'نتیجهٔ اتاق خانوادگی هفت‌خوان یلدا:\n' + lines + tail
  }

  const head = myResult === 'win' ? 'امشب قهرمان شدم!'
    : myResult === 'loss' ? 'امشب یه نبرد سخت داشتم.'
      : 'نبردم مساوی شد.'
  const rival = opponent && opponent.nickname
    ? '\nحریف: ' + opponent.nickname + ' — ' + faNumber(opponent.score) + ' امتیاز'
    : ''
  return head + '\nعنوان: ' + (title || 'نوآموز میدان') + '\nامتیاز من: ' + faNumber(score) + rival + tail
}
