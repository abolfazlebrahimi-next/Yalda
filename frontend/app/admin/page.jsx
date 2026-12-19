'use client'
// app/admin/page.jsx — lightweight admin: question bank editor + operational stats
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { } from '@/components/ui'
import {
  adminGetQuestions, adminUpdateQuestion, adminCreateQuestion,
  adminDeleteQuestion, adminGetStats,
} from '@/lib/api'
import { faDigits, faNumber, CATEGORY_LIST, DIFFICULTY_LABELS } from '@/lib/fa'
import { LightHead, TabBar } from '@/components/light'
import ServerStatus from '@/components/ServerStatus'
import { isOffline } from '@/lib/api'

export default function AdminPage() {
  const [token, setToken] = useState('')
  const [authed, setAuthed] = useState(false)
  const [authError, setAuthError] = useState('')
  const [tab, setTab] = useState('questions')
  const [questions, setQuestions] = useState([])
  const [stats, setStats] = useState(null)
  const [editing, setEditing] = useState(null) // question object being edited
  const [creating, setCreating] = useState(false)

  // admin API returns raw DB rows (snake_case); normalize the fields the UI edits
  const normQ = (r) => ({ ...r, correctAnswer: r.correct_answer ?? r.correctAnswer, sourceUrl: r.source_url || '' })

  useEffect(() => {
    const t = sessionStorage.getItem('admin_token')
    if (t) { setToken(t); tryAuth(t) }
  }, [])

  const tryAuth = async (t) => {
    setAuthError('')
    try {
      const qs = await adminGetQuestions(t)
      setQuestions(qs.questions.map(normQ)); setAuthed(true)
      sessionStorage.setItem('admin_token', t)
      adminGetStats(t).then(setStats).catch(() => {})
    } catch (e) {
      setAuthError(e.message)
      setAuthed(false)
    }
  }

  const refresh = async () => {
    const qs = await adminGetQuestions(token)
    setQuestions(qs.questions.map(normQ))
    adminGetStats(token).then(setStats).catch(() => {})
  }

  const toggleActive = async (q) => {
    await adminUpdateQuestion(token, q.id, { active: !q.active })
    refresh()
  }

  const saveEdit = async (q) => {
    try {
      await adminUpdateQuestion(token, q.id, {
        question: q.question, options: q.options, correctAnswer: q.correctAnswer,
        explanation: q.explanation, category: q.category, difficulty: q.difficulty,
        sourceUrl: (q.sourceUrl || '').trim(),
      })
      setEditing(null); refresh()
    } catch (e) { alert(e.message) }
  }

  const saveCreate = async (q) => {
    try {
      await adminCreateQuestion(token, q)
      setCreating(false); refresh()
    } catch (e) { alert(e.message) }
  }

  const remove = async (q) => {
    if (!confirm(`حذف کامل سؤال «${q.id}»؟ (بهتر است فقط غیرفعال شود)`)) return
    await adminDeleteQuestion(token, q.id)
    refresh()
  }

  if (!authed) {
    return (
      <main className="lt page">
        <LightHead chip="پنل مدیریت" />
        <ServerStatus />
        <div className="card ornate mt-16">
          <h1 className="h-display h-gold" style={{ fontSize: 22 }}>پنل مدیر هفت‌خوان یلدا</h1>
          <p className="subtitle" style={{ fontSize: 13 }}>توکن مدیر (متغیر محیطی ADMIN_TOKEN) را وارد کن.</p>
          <input
            className="input mt-12" type="password" placeholder="ADMIN_TOKEN"
            value={token} onChange={e => setToken(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && tryAuth(token)}
          />
          {authError && <p className="error-text">{authError}</p>}
          <button className="btn btn-gold btn-block mt-12" onClick={() => tryAuth(token)}>ورود</button>
          <p className="hint center-text mt-8">حالت نمایش: هر توکنی (مثلاً <b>demo</b>) پذیرفته می‌شود و بانک سؤال نمایشی باز می‌شود.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="lt page wide">
      <LightHead chip="پنل مدیریت" />
      <h1 className="h-display h-gold" style={{ fontSize: 22 }}>پنل مدیر</h1>
      <ServerStatus />
      {isOffline() && (
        <div className="demo-banner">
          <b>حالت نمایش بدون بک‌اند</b>
          <span>تغییرات ذخیره نمی‌شوند؛ فقط برای بررسی رابط کاربری.</span>
        </div>
      )}

      <div className="tabs mt-12">
        <button className={`tab-btn ${tab === 'questions' ? 'active' : ''}`} onClick={() => setTab('questions')}>سوالات ({faDigits(questions.length)})</button>
        <button className={`tab-btn ${tab === 'stats' ? 'active' : ''}`} onClick={() => setTab('stats')}>آمار و لیدها</button>
      </div>

      {tab === 'questions' && (
        <div>
          <div className="row between">
            <p className="hint">غیرفعال‌سازی = سؤال از بازی کنار می‌رود اما حذف نمی‌شود.</p>
            <button className="btn btn-gold btn-sm" onClick={() => setCreating(true)}>+ افزودن سؤال</button>
          </div>
          <div className="card mt-12" style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr><th>شناسه</th><th>سؤال</th><th>پاسخ درست</th><th>دسته</th><th>سطح</th><th>منبع</th><th>وضعیت</th><th>عملیات</th></tr>
              </thead>
              <tbody>
                {questions.map(q => (
                  <tr key={q.id}>
                    <td dir="ltr">{q.id}</td>
                    <td className="q">{q.question}</td>
                    <td>{q.options[q.correctAnswer]}</td>
                    <td className="small">{q.category}</td>
                    <td className="small">{DIFFICULTY_LABELS[q.difficulty]}</td>
                    <td className="small">
                      {q.sourceUrl
                        ? <a href={q.sourceUrl} target="_blank" rel="noreferrer">منبع</a>
                        : '—'}
                    </td>
                    <td>{q.active ? <span className="badge-on">فعال</span> : <span className="badge-off">غیرفعال</span>}</td>
                    <td>
                      <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(q)}>ویرایش</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => toggleActive(q)}>{q.active ? 'غیرفعال' : 'فعال'}</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => remove(q)}>حذف</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'stats' && stats && (
        <div className="col">
          <div className="stat-grid">
            <StatCell v={faNumber(stats.counts.players)} k="بازیکنان" />
            <StatCell v={faNumber(stats.counts.matches)} k="نبردها" />
            <StatCell v={faNumber(stats.counts.finishedMatches)} k="نبردهای کامل" />
            <StatCell v={faNumber(stats.counts.rooms)} k="اتاق‌ها" />
            <StatCell v={faNumber(stats.counts.leads)} k="لیدهای ثبت‌شده" />
            <StatCell v={faNumber(questions.filter(q => q.active).length)} k="سوالات فعال" />
          </div>

          <div className="card mt-12">
            <div className="section-title">برترین بازیکنان</div>
            <table className="admin-table">
              <thead><tr><th>#</th><th>نام</th><th>شماره</th><th>Elo</th><th>برد/باخت/مساوی</th><th>نبردها</th><th>امتیاز کل</th></tr></thead>
              <tbody>
                {stats.topPlayers.map((p, i) => (
                  <tr key={i}>
                    <td>{faDigits(i + 1)}</td><td>{p.nickname}</td><td dir="ltr">{p.phone || '—'}</td><td>{faNumber(p.elo)}</td>
                    <td>{faDigits(p.wins)}/{faDigits(p.losses)}/{faDigits(p.draws)}</td>
                    <td>{faDigits(p.matches)}</td><td>{faNumber(p.totalPoints)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card mt-12">
            <div className="section-title">لیدهای اخیر (شماره والد)</div>
            {stats.recentLeads.length === 0 && <p className="hint">هنوز لیدی ثبت نشده است.</p>}
            {stats.recentLeads.length > 0 && (
              <table className="admin-table">
                <thead><tr><th>شماره</th><th>راضی به تماس؟</th><th>لقب بازیکن</th><th>زمان</th></tr></thead>
                <tbody>
                  {stats.recentLeads.map(l => (
                    <tr key={l.id}>
                      <td dir="ltr">{l.phone}</td>
                      <td>{l.consent ? 'بله' : 'خیر'}</td>
                      <td>{l.player_nickname || '—'}</td>
                      <td className="small" dir="ltr">{l.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="card mt-12">
            <div className="section-title">نبردهای اخیر</div>
            <table className="admin-table">
              <thead><tr><th>شناسه</th><th>وضعیت</th><th>زمان</th></tr></thead>
              <tbody>
                {stats.recentMatches.map(m => (
                  <tr key={m.id}>
                    <td className="small" dir="ltr">{m.id.slice(0, 8)}…</td>
                    <td>{m.status === 'finished' ? 'پایان‌یافته' : m.status === 'aborted' ? 'لغوشده' : 'فعال'}</td>
                    <td className="small" dir="ltr">{m.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editing && <QuestionModal q={editing} onClose={() => setEditing(null)} onSave={saveEdit} title="ویرایش سؤال" />}
      {creating && <QuestionModal q={blankQuestion()} onClose={() => setCreating(false)} onSave={saveCreate} title="افزودن سؤال تازه" />}

      <Link href="/" className="small muted row center mt-16">بازگشت به خانه</Link>
    
      <TabBar active="" />
    </main>
  )
}

function StatCell({ v, k }) {
  return <div className="stat-cell"><div className="v">{v}</div><div className="k">{k}</div></div>
}

function blankQuestion() {
  return { id: '', question: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '', category: CATEGORY_LIST[0], difficulty: 'easy', sourceUrl: '' }
}

function QuestionModal({ q, onClose, onSave, title }) {
  const [draft, setDraft] = useState({ ...q })
  const set = (patch) => setDraft(d => ({ ...d, ...patch }))
  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="row between">
          <h3>{title}</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>بستن</button>
        </div>
        {!q.id && (
          <div className="field mt-8">
            <label className="field-label">شناسه (مثلاً q041)</label>
            <input className="input" dir="ltr" value={draft.id} onChange={e => set({ id: e.target.value })} />
          </div>
        )}
        <label className="field-label mt-8">متن سؤال</label>
        <textarea className="input" rows={2} value={draft.question} onChange={e => set({ question: e.target.value })} />
        <label className="field-label mt-8">گزینه‌ها (پاسخ درست را علامت بزن)</label>
        {draft.options.map((opt, i) => (
          <div className="row mt-8" key={i}>
            <input
              type="radio" name="correct" checked={draft.correctAnswer === i}
              onChange={() => set({ correctAnswer: i })}
              style={{ width: 20, height: 20, accentColor: 'var(--red-500)' }}
            />
            <input className="input" value={opt} onChange={e => {
              const options = [...draft.options]; options[i] = e.target.value; set({ options })
            }} />
          </div>
        ))}
        <label className="field-label mt-8">توضیح</label>
        <textarea className="input" rows={2} value={draft.explanation} onChange={e => set({ explanation: e.target.value })} />
        <label className="field-label mt-8">منبع بازبینی پاسخ (لینک گنجور یا ویکی‌پدیا)</label>
        <input className="input" dir="ltr" placeholder="https://ganjoor.net/ferdousi/shahname/..." value={draft.sourceUrl || ''} onChange={e => set({ sourceUrl: e.target.value })} />
        <div className="row mt-12">
          <div style={{ flex: 1 }}>
            <label className="field-label">دسته</label>
            <select className="input" value={draft.category} onChange={e => set({ category: e.target.value })}>
              {CATEGORY_LIST.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label className="field-label">سطح</label>
            <select className="input" value={draft.difficulty} onChange={e => set({ difficulty: e.target.value })}>
              <option value="easy">آسان</option>
              <option value="medium">متوسط</option>
              <option value="hard">سخت</option>
            </select>
          </div>
        </div>
        <button className="btn btn-gold btn-block mt-16" onClick={() => onSave(draft)}>ذخیره</button>
      </div>
    </div>
  )
}
