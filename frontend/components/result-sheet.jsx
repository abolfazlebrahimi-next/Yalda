'use client'
// components/result-sheet.jsx — screen 3: the light result sheet (used by the duel page + design preview)
import Link from 'next/link'
import { faDigits, faNumber, formatDuration } from '@/lib/fa'
import { resolveAvatar } from '@/lib/avatars'

export function ResultSheet({
  me,
  opponent,
  myResult,
  durationMs,
  newLeaderboardRank,
  rematchReq,
  rematchSent,
  onRematch,
  onAcceptRematch,
  onShare,
  onClose,
  heroTitle,
  showConfetti = false,
}) {
  const win = myResult === 'win'
  const draw = myResult === 'draw'
  const abandonedLoss = myResult === 'loss' && me?.result === 'abandoned'

  const title = win ? 'قهرمان کامل!' : draw ? 'نبرد برابر' : abandonedLoss ? 'حریف غایب بود' : 'کارنامهٔ تو'
  const sub = win
    ? `${me.nickname} جان، این نبرد را از آنِ خودت کردی.`
    : draw
      ? 'دو پهلوان هم‌سنگ بودید؛ امتیازها نصف شد.'
      : abandonedLoss
        ? 'حریف از میدان رفت و نبرد نیمه‌کاره ماند.'
        : 'پهلوان واقعی از شکست نمی‌ترسد؛ دوباره برخیز!'

  return (
    <div className="res-wrap">
      <div className="res-sheet">
        <span className="res-kicker">{win ? 'نتیجهٔ نبرد' : 'کارنامهٔ نبرد'}</span>

        <div className="res-duel">
          <Duelist side="me" player={me} tag={win ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'} highlight={win} />
          <span className={`res-vs ${win ? 'win' : draw ? 'draw' : ''}`}>VS</span>
          <Duelist side="rival" player={opponent} tag={!win && !draw ? 'برنده' : draw ? 'هم‌سنگ' : 'بازنده'} highlight={!win && !draw} />
        </div>

        <h1 className="res-title">{title}</h1>
        <p className="res-sub">{sub}</p>

        <span className="res-pill">
          عنوان: <b>{heroTitle}</b>
        </span>

        <div className="res-score">
          <span className="n">{faNumber(me.score)}</span>
          <span className="u">امتیاز</span>
        </div>

        {onShare && (
          <button className="res-larger" onClick={onShare}>
            نمایش بزرگتر
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 4h6v6M20 4l-8 8" />
              <path d="M18 14v5.5A1.5 1.5 0 0 1 16.5 21h-11A1.5 1.5 0 0 1 4 19.5v-11A1.5 1.5 0 0 1 5.5 7H11" />
            </svg>
          </button>
        )}

        <div className="res-stats">
          <StatCell v={faDigits(me.correct)} k="درست" />
          <StatCell v={faDigits(me.wrong)} k="غلط" />
          <StatCell v={faDigits(me.unanswered)} k="بی‌پاسخ" />
          <StatCell v={formatDuration(durationMs)} k="زمان" />
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="res-pill">
            امتیاز رتبه: <b>{faNumber(me.elo)}</b>
            {me.eloDelta > 0
              ? <b style={{ color: 'var(--brand-green)' }}>▲ {faNumber(me.eloDelta)}</b>
              : me.eloDelta < 0
                ? <b>▼ {faNumber(Math.abs(me.eloDelta))}</b>
                : null}
          </span>
          {newLeaderboardRank ? <span className="res-pill">رتبهٔ تو: <b>{faDigits(newLeaderboardRank)}</b></span> : null}
          {opponent ? <span className="res-pill">حریف: <b>{faNumber(opponent.score)}</b></span> : null}
        </div>

        {rematchReq && (
          <div className="res-rematch">
            <span>{rematchReq} مسابقهٔ دوباره می‌خواهد!</span>
            <button className="lp-btn lp-btn--green lp-btn--sm" onClick={onAcceptRematch}>می‌پذیرم</button>
          </div>
        )}

        <div className="res-actions">
          {onRematch && (
            <button className="lp-btn lp-btn--red lp-btn--full" onClick={onRematch} disabled={rematchSent}>
              {rematchSent ? 'در انتظار حریف…' : 'مسابقهٔ دوباره'}
            </button>
          )}
          <div className="res-pair">
            <Link className="lp-btn lp-btn--outline lp-btn--sm" href="/leaderboard">جدول رقابت</Link>
            <Link className="lp-btn lp-btn--outline lp-btn--sm" href="/">بازگشت به خانه</Link>
          </div>
          {onClose && (
            <button className="lp-btn lp-btn--ghost lp-btn--full res-close" onClick={onClose}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
              بستن
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Duelist({ player, tag, highlight, side }) {
  const avatar = resolveAvatar(player?.avatar, player?.playerId)
  return (
    <div className={`res-duelist res-duelist--${side} ${highlight ? 'is-winner' : ''}`}>
      <div className="res-duelist-frame">
        <img src={avatar?.face} alt={player?.nickname || ''} width={126} height={126} />
      </div>
      <b className="res-duelist-name">{player?.nickname || 'پهلوانِ ناشناس'}</b>
      <span className="res-duelist-score">{faNumber(player?.score ?? 0)}</span>
      <span className={`res-duelist-tag ${highlight ? 'is-win' : ''}`}>{tag}</span>
    </div>
  )
}

function StatCell({ v, k }) {
  return <div className="res-stat"><div className="v">{v}</div><div className="k">{k}</div></div>
}
