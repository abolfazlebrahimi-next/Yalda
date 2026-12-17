'use client'
// app/leaderboard/page.jsx — screen 2: podium + minimal ranking list (global duel leaderboard)
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { KidAvatar, avatarVariant, CrownTiny, GirlTrophy } from '@/components/characters'
import { LightHead, TabBar } from '@/components/light'
import { getLeaderboard } from '@/lib/api'
import { getIdentity } from '@/lib/identity'
import { faDigits, faNumber } from '@/lib/fa'

const PAGE_SIZE = 20

export default function LeaderboardPage() {
  const [data, setData] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [monthLabel, setMonthLabel] = useState('یلدا ۱۴۰۵')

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

  const entries = data?.entries || []
  const top3 = entries.slice(0, 3)
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const myId = useMemo(() => (typeof window !== 'undefined' ? getIdentity().playerId : ''), [])

  const podium = [1, 0, 2].filter(i => top3[i])

  return (
    <main className="lp">
      <div className="lp-inner lp-fadein">
        <LightHead chip={monthLabel} />

        <div className="lm-title-row">
          <div>
            <h1>تالار قهرمانان</h1>
            <p>{monthLabel} · جدول جهانی نبردها</p>
          </div>
          <Link href="/" className="lm-icon-btn" aria-label="بازگشت به خانه">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        </div>

        {/* ---- podium ---- */}
        {podium.length > 0 && (
          <div className="podium">
            {podium.map(i => {
              const p = top3[i]
              const place = i + 1
              const size = place === 1 ? 74 : 58
              return (
                <div className="podium-slot" key={p.id}>
                  <div className="podium-face">
                    {place === 1 && <CrownTiny size={26} className="podium-crown" />}
                    <div className={`podium-avatar ${place === 1 ? 'podium-avatar--first' : ''}`}>
                      <KidAvatar size={size} variant={avatarVariant(p.id)} />
                    </div>
                  </div>
                  <span className="podium-name">{p.nickname}</span>
                  <span className="podium-score">{faNumber(p.elo)} امتیاز</span>
                  <div className={`podium-block podium-block--${place}`}>{faDigits(place)}</div>
                </div>
              )
            })}
          </div>
        )}

        {data?.me && (
          <div className="me-card">
            <div>
              <div className="k">رتبهٔ تو</div>
              <div className="v">{faDigits(data.me.rank)} از {faNumber(data.total)}</div>
            </div>
            <div className="lb-chips">
              <span className="lb-chip lb-chip--up">▲ {faDigits(data.me.wins)}</span>
              <span className="lb-chip lb-chip--down">▼ {faDigits(data.me.losses)}</span>
              <span className="lb-chip" style={{ background: '#fff', color: 'var(--ink-700)', border: '1px solid var(--line)' }}>
                {faNumber(data.me.elo)}
              </span>
            </div>
          </div>
        )}

        {/* ---- list ---- */}
        {loading && !entries.length && (
          <div className="lb-sheet">
            {[0, 1, 2, 3, 4].map(i => (
              <div className="lb-row" key={i} style={{ opacity: 0.4 - i * 0.05 }}>
                <span className="lb-rank">{faDigits(i + 1)}</span>
                <span className="lb-face" />
                <span className="lb-who"><span className="lb-nick">…</span></span>
                <span className="lb-score"><span className="lb-pts">—</span></span>
              </div>
            ))}
          </div>
        )}

        {!loading && entries.length === 0 && (
          <div className="lp-empty">
            <GirlTrophy size={132} />
            <p>
              هنوز نبردی ثبت نشده است. نخستین قهرمان تالار باش!
            </p>
            <Link href="/duel" className="lp-btn lp-btn--red lp-btn--sm" style={{ marginTop: 4 }}>
              شروع نبرد
            </Link>
          </div>
        )}

        {entries.length > 0 && (
          <div className="lb-sheet">
            {entries.map((p, i) => {
              const rank = (page - 1) * PAGE_SIZE + i + 1
              const isMe = data?.me?.id === p.id || p.id === myId
              return (
                <div key={p.id} className={`lb-row ${isMe ? 'lb-row--me' : ''}`}>
                  <span className={`lb-rank ${rank <= 3 ? 'lb-rank--top' : ''}`}>{faDigits(rank)}</span>
                  <span className="lb-face"><KidAvatar size={40} variant={avatarVariant(p.id)} /></span>
                  <span className="lb-who">
                    <span className="lb-nick">{p.nickname}</span>
                    <span className="lb-meta">
                      {faDigits(p.wins)} برد · {faDigits(p.matches)} نبرد · {faDigits(p.winRate || 0)}٪
                    </span>
                  </span>
                  <span className="lb-score">
                    <span className="lb-pts">{faNumber(p.elo)}</span>
                    <span className="lb-chips">
                      <span className="lb-chip lb-chip--up">▲ {faDigits(p.wins)}</span>
                      <span className="lb-chip lb-chip--down">▼ {faDigits(p.losses)}</span>
                    </span>
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <button className="lp-btn lp-btn--outline lp-btn--sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
              قبلی
            </button>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)' }}>
              {faDigits(page)} از {faDigits(totalPages)}
            </span>
            <button className="lp-btn lp-btn--outline lp-btn--sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
              بعدی
            </button>
          </div>
        )}

        <p className="lp-note" style={{ margin: 0 }}>
          رتبه‌بندی بر پایهٔ <b>Elo</b>، تعداد پیروزی و مجموع امتیاز است.
          امتیازهای اتاق خانوادگی در این جدول اثری ندارند.
        </p>
      </div>

      <TabBar active="board" />
    </main>
  )
}
