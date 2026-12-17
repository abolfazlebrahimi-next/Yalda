'use client'
// app/leaderboard/page.jsx — تالار قهرمانان: global duel leaderboard (top 100, paginated)
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { TopBar, OrnamentDivider } from '@/components/ui'
import { Crown, Star8, SwordsIcon } from '@/components/art'
import { getLeaderboard } from '@/lib/api'
import { getIdentity } from '@/lib/identity'
import { faDigits, faNumber } from '@/lib/fa'

export default function LeaderboardPage() {
  const [data, setData] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getLeaderboard(page, 20)
      .then(setData)
      .catch(() => setData({ entries: [], total: 0, me: null }))
      .finally(() => setLoading(false))
  }, [page])

  const entries = data?.entries || []
  const top3 = entries.slice(0, 3)
  const totalPages = data ? Math.max(1, Math.ceil(data.total / 20)) : 1

  return (
    <main className="page wide">
      <TopBar />

      <div className="row center" style={{ gap: 8 }}>
        <Crown size={54} className="crown" />
        <h1 className="h-display h-gold">تالار قهرمانان</h1>
      </div>
      <p className="subtitle">رتبه‌بندی جهانی «نبرد تن‌به‌تن» بر پایه امتیاز Elo، پیروزی‌ها و مجموع امتیازها. امتیازهای اتاق‌های خانوادگی در این جدول اثری ندارند.</p>

      {data && data.total > 0 && (
        <div className="podium mt-16">
          {[1, 0, 2].filter(i => top3[i]).map(i => {
            const p = top3[i]
            const bar = i === 0 ? 'b1' : i === 1 ? 'b2' : 'b3'
            return (
              <div className="col" key={p.id} style={{ gap: 6 }}>
                <span>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                <span className="nick">{p.nickname}</span>
                <span className="sc">{faNumber(p.elo)}</span>
                <div className={`bar ${bar}`} />
              </div>
            )
          })}
        </div>
      )}

      {data?.me && (
        <div className="status-banner ok mt-16 row between">
          <span>رتبه تو: <b>{faDigits(data.me.rank)}</b> از {faNumber(data.total)}</span>
          <span className="small">{faDigits(data.me.wins)} برد از {faDigits(data.me.matches)} نبرد — Elo {faNumber(data.me.elo)}</span>
        </div>
      )}

      <OrnamentDivider>جدول قهرمانان</OrnamentDivider>

      <div className="lb-table">
        <div className="lb-row head">
          <span>رتبه</span><span>قهرمان</span><span>برد / نبرد</span><span className="nowrap">Elo</span>
        </div>
        {loading && <p className="hint center-text">در حال بارگذاری…</p>}
        {!loading && entries.length === 0 && (
          <div className="card-soft center-text">
            <SwordsIcon size={48} />
            <p className="hint mt-8">هنوز نبردی ثبت نشده؛ نخستین قهرمان باش!</p>
            <Link className="btn btn-gold mt-12" href="/duel">شروع نبرد</Link>
          </div>
        )}
        {entries.map((p, i) => {
          const rank = (page - 1) * 20 + i + 1
          return (
            <div key={p.id} className={`lb-row ${data?.me?.id === p.id ? 'me' : ''}`}>
              <span className="num">{faDigits(rank)}</span>
              <span className="nick-cell">
                <span className="avatar sm">{p.nickname.slice(0, 1)}</span>
                <span className="n">{p.nickname}</span>
              </span>
              <span className="num">
                {faDigits(p.wins)}/{faDigits(p.matches)}
                <span className="sub-num"> ({faDigits(p.winRate || 0)}٪)</span>
              </span>
              <span className="num">{faNumber(p.elo)}</span>
            </div>
          )
        })}
      </div>

      {totalPages > 1 && (
        <div className="row center mt-16" style={{ gap: 10 }}>
          <button className="btn btn-ghost btn-sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>قبلی</button>
          <span className="small muted">صفحه {faDigits(page)} از {faDigits(totalPages)}</span>
          <button className="btn btn-ghost btn-sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>بعدی</button>
        </div>
      )}

      <Link href="/" className="small muted row center mt-16">بازگشت به خانه</Link>
    </main>
  )
}
