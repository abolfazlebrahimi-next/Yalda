'use client'
// app/design/page.jsx — living style guide for the minimal red/green design
import Link from 'next/link'
import { BoyReading, GirlTrophy, GirlLaptop, KidAvatar, avatarVariant, Spark, CrownTiny, palette } from '@/components/characters'
import { LightHead, TabBar, SectionHead, Avatar } from '@/components/light'
import { PRESET_AVATARS, DEFAULT_AVATAR, avatarById } from '@/lib/avatars'
import { ResultSheet } from '@/components/result-sheet'

const SAMPLE = {
  me: { nickname: 'رستم', score: 215, correct: 10, wrong: 0, unanswered: 0, elo: 1042, eloDelta: 16 },
  opponent: { score: 96 },
  myResult: 'win',
  durationMs: 96000,
  newLeaderboardRank: 4,
}

const SWATCHES = [
  ['قرمز اصلی', palette.red, '#C4303F'],
  ['قرمز تیره', palette.redDeep, '#96202D'],
  ['سبز اصلی', palette.green, '#1E7A4F'],
  ['سبز تیره', palette.greenDeep, '#14603C'],
  ['کاغذ', '#F6F3EC', '#F6F3EC'],
  ['کاغذ تیره', '#EFEADF', '#EFEADF'],
  ['طلایی (جام)', palette.amber, '#E9A93C'],
  ['متن', palette.ink, '#1A1B18'],
]

const PLAYERS = [
  ['سهرابِ نیم‌روز', 1120, 9, 2],
  ['رستم دستان', 1108, 8, 3],
  ['گردآفرید', 1088, 7, 3],
  ['تهمینه', 1074, 6, 2],
]

export default function DesignPage() {
  return (
    <main className="lp">
      <div className="lp-inner lp-fadein">
        <LightHead chip="راهنمای طراحی" />

        <div className="lm-title-row">
          <div>
            <h1>سیستم طراحی</h1>
            <p>مینیمال، قرمز و سبز · فول‌اسکرین + تصویر</p>
          </div>
          <Link href="/" className="lm-icon-btn" aria-label="بازگشت">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        </div>

        {/* characters */}
        <section className="lp-section">
          <SectionHead title="کاراکترهای اصلی" action="تصویر ۳بعدی · ساختهٔ خودمان" />
          <div className="ds-cast">
            {[
              ['/art/av-thinker.webp', 'پهلوانِ پرسش', '#FBE9EA', 'کارت قرمز · صفحهٔ اول'],
              ['/art/hero-boy-book.webp', 'بانوی دانش', '#EAF0FB', 'آواتار · کتاب‌خوان'],
              ['/art/hero-girl-gamer.webp', 'شاهِ پیروز', '#F2E9FB', 'کارنامهٔ برد'],
              ['/art/hero-boy-lantern.webp', 'آهنگرِ پهلوان', '#FDEDE6', 'با دست‌های خودم می‌سازم'],
            ].map(([src, label, bg, note]) => (
              <div className="ds-cast-card" key={src} style={{ background: bg }}>
                <img src={src} alt={label} loading="lazy" />
                <b>{label}</b>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* avatars */}
        <section className="lp-section">
          <SectionHead title="آواتارها" action="SVG · درون برنامه" />
          <div className="ds-chars">
            {[
              [BoyReading, 'پهلوانِ کتاب‌خوان', '#FBE9EA'],
              [GirlTrophy, 'قهرمان با جام', '#E4F1E9'],
              [GirlLaptop, 'بازیکنِ لحظه‌ای', '#F6F3EC'],
            ].map(([Cmp, label, bg]) => (
              <div className="ds-char" key={label} style={{ background: bg }}>
                <Cmp size={104} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ready-made profiles */}
        <section className="lp-section">
          <SectionHead title="پروفایل‌های آماده" action="۶ چهره + پیش‌فرض" />
          <div className="pf-grid">
            {PRESET_AVATARS.map(a => (
              <div className="pf-card" key={a.id} style={{ background: a.bg, '--ring': a.ring }}>
                {a.id === DEFAULT_AVATAR && <span className="pf-badge">پیش‌فرض کلاسیک</span>}
                <img src={a.src} alt={a.name} loading="lazy" />
                <b>{a.name}</b>
                <span>{a.motto}</span>
              </div>
            ))}
          </div>
          <div className="ds-avatars" style={{ marginTop: 10 }}>
            <Avatar avatar={avatarById('champion')} size={38} />
            <Avatar avatar={avatarById('thinker')} size={38} />
            <Avatar avatar={avatarById('yalda')} size={38} />
            <span className="ds-av-note">
              <Spark size={14} /> آواتار ناوبری از پروفایل انتخاب‌شده می‌آید
            </span>
          </div>
        </section>

        {/* onboarding flow */}
        <section className="lp-section">
          <SectionHead title="ورود سه‌گامی" action="شماره → کد → نام" />
          <div className="ds-flow">
            <div className="ds-flow-step"><b>۱</b><span>شمارهٔ موبایل</span><i>۰۹…</i></div>
            <div className="ds-flow-arrow">→</div>
            <div className="ds-flow-step"><b>۲</b><span>کد پنج‌رقمی</span><i>پیامک</i></div>
            <div className="ds-flow-arrow">→</div>
            <div className="ds-flow-step"><b>۳</b><span>نام و نام خانوادگی</span><i>+ چهره</i></div>
          </div>
          <div className="lp-actions" style={{ marginTop: 10 }}>
            <Link href="/login" className="lp-btn lp-btn--red lp-btn--full">صفحهٔ ورود</Link>
            <Link href="/profile" className="lp-btn lp-btn--outline lp-btn--full">صفحهٔ پروفایل</Link>
          </div>
        </section>

        {/* palette */}
        <section className="lp-section">
          <SectionHead title="پالت رنگ" action="۸ رنگ" />
          <div className="ds-swatches">
            {SWATCHES.map(([name, , hex]) => (
              <div className="ds-swatch" key={hex}>
                <i style={{ background: hex }} />
                <span>{name}</span>
                <code>{hex}</code>
              </div>
            ))}
          </div>
        </section>

        {/* buttons */}
        <section className="lp-section">
          <SectionHead title="دکمه‌ها" />
          <div className="lp-actions">
            <button className="lp-btn lp-btn--red lp-btn--full">شروع بازی</button>
            <button className="lp-btn lp-btn--green lp-btn--full">ساخت اتاق خانوادگی</button>
            <button className="lp-btn lp-btn--outline lp-btn--full">مشاهدهٔ قهرمانان</button>
          </div>
        </section>

        {/* avatars */}
        <section className="lp-section">
          <SectionHead title="آواتار بازیکن‌ها" action="۶ حالت" />
          <div className="ds-avatars">
            {[0, 1, 2, 3, 4, 5].map(v => <KidAvatar key={v} size={46} variant={v} />)}
            <span className="ds-av-note">
              <Spark size={14} /> بر اساس شناسهٔ بازیکن انتخاب می‌شود
            </span>
          </div>
        </section>

        {/* mini leaderboard */}
        <section className="lp-section">
          <SectionHead title="ردیف جدول" action="فشرده و خوانا" />
          <div className="lb-sheet">
            {PLAYERS.map(([name, elo, wins, losses], i) => (
              <div className="lb-row" key={name}>
                <span className={`lb-rank ${i < 3 ? 'lb-rank--top' : ''}`}>{['۱', '۲', '۳', '۴'][i]}</span>
                <span className="lb-face"><KidAvatar size={40} variant={avatarVariant(name)} /></span>
                <span className="lb-who">
                  <span className="lb-nick">{name}</span>
                  <span className="lb-meta">{wins} برد · {wins + losses} نبرد</span>
                </span>
                <span className="lb-score">
                  <span className="lb-pts">{elo}</span>
                  <span className="lb-chips">
                    <span className="lb-chip lb-chip--up">▲ {wins}</span>
                    <span className="lb-chip lb-chip--down">▼ {losses}</span>
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: 'var(--brand-amber)' }}>
            <CrownTiny size={22} />
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-500)' }}>نشان نفر اول</span>
          </div>
        </section>

        {/* result sheet */}
        <section className="lp-section">
          <SectionHead title="صفحهٔ نتیجه" action="لمس آخر" />
          <ResultSheet
            me={SAMPLE.me}
            opponent={SAMPLE.opponent}
            myResult={SAMPLE.myResult}
            durationMs={SAMPLE.durationMs}
            newLeaderboardRank={SAMPLE.newLeaderboardRank}
            heroTitle="امتیاز کامل"
          />
        </section>

        <p className="lp-note" style={{ margin: 0 }}>
          کاراکترهای صفحهٔ اول تصویرهای سه‌بعدیِ ساخته‌شده با مدل تصویرساز هستند (پس‌زمینه حذف شده،
          خروجی WebP سبک). آواتارهای داخل بازی و آیکون‌ها هنوز SVG دست‌ساز و بدون وابستگی خارجی‌اند.
          رنگ‌ها با متغیرهای CSS تعریف شده‌اند تا تم را بتوان یک‌جا عوض کرد.
        </p>
      </div>

      <TabBar active="home" />
    </main>
  )
}
