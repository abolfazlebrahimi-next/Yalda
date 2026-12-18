'use client'
// components/social-sheet.jsx — «ما را در شبکه‌های اجتماعی دنبال کنید»
// هر شبکه یک دکمه است؛ آیدی (@luko_ir) هیچ‌جا نمایش داده نمی‌شود.
import { useEffect } from 'react'

const I = ({ children }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    {children}
  </svg>
)

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'اینستاگرام',
    href: 'https://instagram.com/luko_ir',
    color: '#E1306C',
    tint: '#FCE9F0',
    icon: (
      <I>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.2" cy="6.9" r="1.25" fill="currentColor" />
      </I>
    ),
  },
  {
    id: 'telegram',
    label: 'تلگرام',
    href: 'https://t.me/luko_ir',
    color: '#229ED9',
    tint: '#E6F3FB',
    icon: (
      <I>
        <path d="M21 3.4 2.9 10.3c-.9.3-.9 1.4.1 1.7l4.3 1.3 1.6 4.9c.2.7 1 .9 1.5.3l2.3-2.5 4.4 3.2c.6.4 1.4.1 1.5-.7L22.9 4.4c.2-.9-.7-1.4-1.9-1Z" fill="currentColor" />
        <path d="M7.4 13.2 18.6 5.9l-8.2 8.6-.4 4-1.3-3.9Z" fill="#fff" opacity=".35" />
      </I>
    ),
  },
  {
    id: 'bale',
    label: 'بله',
    href: 'https://ble.ir/luko_ir',
    color: '#1FA48F',
    tint: '#E3F4F1',
    icon: (
      <I>
        <path d="M20.5 11.4c0 4.3-3.8 7.7-8.5 7.7-1 0-2-.2-2.9-.5L4.3 20.6l1.3-3.6A7.3 7.3 0 0 1 3.5 11.4c0-4.3 3.8-7.7 8.5-7.7s8.5 3.4 8.5 7.7Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="8.6" cy="11.4" r="1.2" fill="currentColor" />
        <circle cx="12" cy="11.4" r="1.2" fill="currentColor" />
        <circle cx="15.4" cy="11.4" r="1.2" fill="currentColor" />
      </I>
    ),
  },
  {
    id: 'rubika',
    label: 'روبیکا',
    href: 'https://rubika.ir/luko_ir',
    color: '#6D3BE4',
    tint: '#EEE9FD',
    icon: (
      <I>
        <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="6" fill="none" stroke="currentColor" strokeWidth="1.9" />
        <path d="M8.6 17V8.2h4.1a2.9 2.9 0 0 1 0 5.8H8.6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.3 14 15.7 17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </I>
    ),
  },
  {
    id: 'linkedin',
    label: 'لینکدین',
    href: 'https://www.linkedin.com/company/luko_ir',
    color: '#0A66C2',
    tint: '#E5EFFA',
    icon: (
      <I>
        <path d="M4.9 3.4a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8ZM3.1 9.4h3.7V21H3.1zM9.2 9.4h3.5v1.6h.05c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.3 4.4 5.4V21h-3.7v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9.2z" fill="currentColor" />
      </I>
    ),
  },
]

export default function SocialSheet({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="شبکه‌های اجتماعی" onClick={onClose}>
      <div className="sheet soc-sheet" onClick={e => e.stopPropagation()}>
        <div className="sheet-grip" />
        <h2>ما را در شبکه‌های اجتماعی دنبال کنید</h2>
        <p>روی هر شبکه بزن تا همان‌جا سراغمان را بگیری:</p>

        <div className="soc-list">
          {SOCIAL_LINKS.map(s => (
            <a
              key={s.id}
              className="soc-btn"
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--soc': s.color, '--soc-tint': s.tint }}
              onClick={onClose}
            >
              <span className="soc-ico">{s.icon}</span>
              <span className="soc-label">{s.label}</span>
              <span className="soc-go">‹</span>
            </a>
          ))}
        </div>

        <button className="lp-btn lp-btn--ghost lp-btn--full" onClick={onClose}>بستن</button>
      </div>
    </div>
  )
}
