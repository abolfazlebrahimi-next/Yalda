'use client'
// app/leaderboard/page.jsx — تالار قهرمانان سلطنتی: تاج یاقوت‌دار، سکوی مخمل سرخ با
// لبهٔ طلایی و طوقهٔ برگ زیتون دور شماره‌ها، روی تالار شب‌رنگ با قاب طلایی
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { TabBar } from '@/components/light'
import { getLeaderboard } from '@/lib/api'
import { getIdentity } from '@/lib/identity'
import { resolveAvatar } from '@/lib/avatars'
import { faDigits, faNumber } from '@/lib/fa'

const PAGE_SIZE = 20

const SORTS = [
  { key: 'elo', label: 'بیشترین امتیاز' },
  { key: 'wins', label: 'بیشترین برد' },
]

/* ------------------------------------------------------------- royal pieces */

/** تاج سلطنتی با نگین‌های یاقوتی — نقش ثابت بالای سکوی نفر اول */
function RoyalCrown() {
  return (
    <svg viewBox="0 0 72 50" className="royal-crown" aria-hidden="true">
      <defs>
        <linearGradient id="talar-crown-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4d6" />
          <stop offset="0.45" stopColor="#f2c46c" />
          <stop offset="1" stopColor="#b8862c" />
        </linearGradient>
      </defs>
      {/* پنج تیغهٔ تاج */}
      <path
        d="M8 33 L6 11 L19 21 L27 5 L36 19 L45 5 L53 21 L66 11 L64 33 Z"
        fill="url(#talar-crown-gold)"
        stroke="#8a5f1c"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* نوار پایهٔ تاج */}
      <rect x="7" y="31" width="58" height="10" rx="3.5" fill="url(#talar-crown-gold)" stroke="#8a5f1c" strokeWidth="1" />
      {/* نگین‌های یاقوتی */}
      <circle cx="36" cy="9.5" r="3.4" fill="#d2202f" stroke="#7e0f18" strokeWidth="1" />
      <circle cx="20" cy="36" r="2.5" fill="#d2202f" stroke="#7e0f18" strokeWidth="0.8" />
      <circle cx="36" cy="36" r="2.5" fill="#d2202f" stroke="#7e0f18" strokeWidth="0.8" />
      <circle cx="52" cy="36" r="2.5" fill="#d2202f" stroke="#7e0f18" strokeWidth="0.8" />
    </svg>
  )
}

/** شاخهٔ برگ زیتون طلایی — دوبار (چپ/راست) دور شمارهٔ سکو بسته می‌شود */
function Laurel({ side }) {
  const leaves = [7, 14, 21, 28, 35, 41]
  return (
    <svg viewBox="0 0 22 48" className={`laurel laurel--${side}`} aria-hidden="true">
      <path d="M17 3 C9 16 9 34 17 45" fill="none" stroke="#c9962f" strokeWidth="1.7" strokeLinecap="round" />
      {leaves.map((y, i) => (
        <path
          key={i}
          d={`M14 ${y} q-9 -1 -11 7 q9 3 11 -7`}
          fill="#d9a642"
          opacity={0.9 - i * 0.09}
        />
      ))}
    </svg>
  )
}

/** شمارهٔ رتبه روی سکو، در قاب طوقهٔ طلایی */
function LaurelNumber({ place }) {
  return (
    <div className="lbp-num">
      <Laurel side="left" />
      <span>{faDigits(place)}</span>
      <Laurel side="right" />
    </div>
  )
}

/** خط تزئینی طلایی با لوزی میانی — زیر عنوان تالار */
function OrnamentDivider() {
  return (
    <svg viewBox="0 0 140 12" className="royal-divider" aria-hidden="true">
      <defs>
        <linearGradient id="talar-line-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e7b85b" stopOpacity="0" />
          <stop offset="1" stopColor="#e7b85b" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="talar-line-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e7b85b" stopOpacity="0.9" />
          <stop offset="1" stopColor="#e7b85b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="6" y1="6" x2="58" y2="6" stroke="url(#talar-line-l)" strokeWidth="1.4" />
      <rect x="65" y="1.5" width="9" height="9" transform="rotate(45 69.5 6)" fill="#e7b85b" />
      <rect x="67.5" y="4" width="4" height="4" transform="rotate(45 69.5 6)" fill="#7e0f18" />
      <line x1="82" y1="6" x2="134" y2="6" stroke="url(#talar-line-r)" strokeWidth="1.4" />
    </svg>
  )
}

/* -------------------------------------------------------------------- page */

export default function LeaderboardPage() {
  const [data, setData] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [monthLabel, setMonthLabel] = useState('شب یلدا ۱۴۰۵')
  const [sort, setSort] = useState('elo')
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    try {
      setMonthLabel(new Intl.DateTimeFormat('fa-IR-u-ca-persian', { month: 'long', year: 'numeric' }).format(new Date()))
    } catch { /* keep fallback */ }
  }, [])

  useEffect(() => {
    setLoading(true)
    getLeaderboard(page, PAGE_SIZE)
      .then(setData)
      .catch(() => setData({ entries: [], total: 0, me: null }))
      .finally(() => setLoading(false))
  }, [page])

  const myId = useMemo(() => (typeof window !== 'undefined' ? getIdentity().playerId : ''), [])
  // the avatar the player picked on the profile screen (falls back to the hashed default)
  const myAvatar = useMemo(() => {
    const id = typeof window !== 'undefined' ? getIdentity() : { avatar: '', playerId: myId }
    return resolveAvatar(id.avatar || (data?.me?.avatar || undefined), myId)
  }, [myId, data])

  const entries = useMemo(() => {
    const list = [...(data?.entries || [])]
    if (sort === 'wins') list.sort((a, b) => b.wins - a.wins || b.elo - a.elo)
    return list
  }, [data, sort])

  const firstPage = page === 1
  const top3 = firstPage ? entries.slice(0, 3) : []
  const rest = firstPage ? entries.slice(3) : entries
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1

  // server stores the chosen face; without one, keep the stable hashed pick
  const face = p => resolveAvatar(p.avatar || undefined, p.id)

  return (
    <main className="lb-page">
      <section className="lb-card">
        {/* ---------------- header ---------------- */}
        <header className="lb-head">
          <Link href="/" className="lb-round" aria-label="بستن">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>

          <div className="lb-head-title">
            <h1>تالار قهرمانان</h1>
            <OrnamentDivider />
            <span className="royal-chip"><i />{monthLabel}</span>
            {data?.me && <em>رتبهٔ تو: {faDigits(data.me.rank)} از {faNumber(data.total)}</em>}
          </div>

          <button className={`lb-round ${menu ? 'is-on' : ''}`} aria-label="مرتب‌سازی" onClick={() => setMenu(v => !v)}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
              <circle cx="6" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="18" cy="12" r="1.8" />
            </svg>
          </button>

          {menu && (
            <div className="lb-menu">
              {SORTS.map(s => (
                <button
                  key={s.key}
                  className={sort === s.key ? 'is-on' : ''}
                  onClick={() => { setSort(s.key); setMenu(false) }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </header>

        {data?.demo && (
          <div className="demo-banner">
            <b>الان به بازی وصل نیستیم</b>
            <span>چند لحظه بعد صفحه را تازه کن؛ تا آن موقع این جدول نمونه‌ای است و نبردها ذخیره نمی‌شوند.</span>
          </div>
        )}

        {/* ---------------- podium ---------------- */}
        <div className="lb-stage">
          <div className="lb-podium">
            {[1, 0, 2].filter(i => top3[i]).map(i => {
              const p = top3[i]
              const place = i + 1
              const av = face(p)
              const up = p.wins >= p.losses
              return (
                <div className={`lbp lbp--${place}`} key={p.id}>
                  <div className="lbp-face">
                    {place === 1 && <RoyalCrown />}
                    <span className="lbp-av" style={{ '--ring': av.ring, '--tint': av.bg }}>
                      <img src={av.face} alt="" />
                    </span>
                    <b title={p.nickname}>{p.nickname}</b>
                    <i>{faNumber(p.elo)} امتیاز</i>
                    <span className={`lbp-badge ${up ? 'up' : 'down'}`}>{up ? '▲' : '▼'} {faDigits(up ? p.wins : p.losses)}</span>
                  </div>
                  <div className={`lbp-block lbp-block--art lbp-block--art-${place}`} aria-label={`سکوی رتبهٔ ${faDigits(place)}`}>
                    <img
                      src={`/art/podium-${place === 1 ? 'first' : place === 2 ? 'second' : 'third'}.webp`}
                      alt={`سکوی رتبهٔ ${faDigits(place)}`}
                      width="240"
                      height="240"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ---------------- ranking sheet ---------------- */}
        <div className="lb-sheet">
          <span className="lb-grip" />

          {loading && !entries.length && (
            <div className="lb-rows">
              {[0, 1, 2, 3].map(i => (
                <div className="lbr" key={i} style={{ opacity: 0.45 - i * 0.07 }}>
                  <span className="lbr-av" />
                  <span className="lbr-who"><b>…</b><i>—</i></span>
                  <span className="lbr-chip">—</span>
                </div>
              ))}
            </div>
          )}

          {!loading && entries.length === 0 && (
            <div className="lb-empty">
              <img src={myAvatar.src} alt="" />
              <p>هنوز نبردی ثبت نشده است. نخستین قهرمان تالار باش!</p>
              <Link href="/duel" className="lp-btn lp-btn--red lp-btn--sm">شروع نبرد</Link>
            </div>
          )}

          {entries.length > 0 && (
            <div className="lb-rows">
              {rest.length === 0 && entries.slice(0, 3).map((p, i) => (
                <Row key={p.id} p={p} rank={i + 1} me={p.id === myId} face={face(p)} />
              ))}
              {rest.map((p, i) => (
                <Row
                  key={p.id}
                  p={p}
                  rank={firstPage ? i + 4 : (page - 1) * PAGE_SIZE + i + 1}
                  me={p.id === myId}
                  face={face(p)}
                />
              ))}
            </div>
          )}

          {/* ---------------- جوایز شب یلدا ---------------- */}
          <section className="lb-prizes" aria-label="جوایز تالار قهرمانان">
            <header className="lb-prizes-head">
              <span className="lb-prizes-gem" />
              <h2>جوایز شب یلدا</h2>
              <span className="lb-prizes-note">پایان کمپین</span>
            </header>

            <div className="lb-prizes-top">
              <PrizeRow place={1} title="اشتراک یک‌ساله" pack="پک ویژه" />
              <PrizeRow place={2} title="اشتراک شش‌ماهه" pack="پک ویژه" />
              <PrizeRow place={3} title="اشتراک سه‌ماهه" pack="پک ویژه" />
            </div>
            <div className="lb-prizes-rest">
              <b>۴ تا ۱۰</b>
              <span>اشتراک یک‌ماهه + نشان اختصاصی لوکو در پروفایل</span>
            </div>
          </section>

          {totalPages > 1 && (
            <div className="lb-pager">
              <button className="lp-btn lp-btn--outline lp-btn--sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>قبلی</button>
              <span>{faDigits(page)} از {faDigits(totalPages)}</span>
              <button className="lp-btn lp-btn--outline lp-btn--sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>بعدی</button>
            </div>
          )}
        </div>
      </section>

      <TabBar active="board" />
    </main>
  )
}

function PrizeRow({ place, title, pack }) {
  return (
    <div className={`lb-prize-place lb-prize-place--${place}`}>
      <span className="lb-prize-medal">{place === 1 ? '🥇' : place === 2 ? '🥈' : '🥉'}</span>
      <b className="lb-prize-rank">نفر {faDigits(place)}</b>
      <span className="lb-prize-title">{title}</span>
      <span className="lb-prize-pack">{pack}</span>
    </div>
  )
}

function Row({ p, rank, me, face }) {
  const up = p.wins >= p.losses
  return (
    <div className={`lbr ${me ? 'is-me' : ''}`}>
      <span className="lbr-rank">{faDigits(rank)}</span>
      <span className="lbr-av" style={{ background: face.bg }}>
        <img src={face.face} alt="" />
      </span>
      <span className="lbr-who">
        <b>{p.nickname}{me ? ' · تو' : ''}</b>
        <i>{faNumber(p.elo)} امتیاز · {faDigits(p.wins)} برد</i>
      </span>
      <span className={`lbr-chip ${up ? 'up' : 'down'}`}>
        {faDigits(up ? p.wins : p.losses)} {up ? '▲' : '▼'}
      </span>
    </div>
  )
}
