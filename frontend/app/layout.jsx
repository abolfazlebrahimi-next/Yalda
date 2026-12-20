import './globals.css'
import './design.css'
import './theme-light.css'
import './yalda-fixes.css'
import './talar-royal.css'
import './home-wide.css'
import { Snowfall } from '@/components/art'
import SoundManager from '@/components/sound-manager'

export const metadata = {
  title: ' هفت خوان یلدا | یلدای لوکو',
  description: 'هفت‌خوان یلدا؛ بازی چندنفره آنلاین شاهنامه برای شب یلدا؛ نبرد تن‌به‌تن و رقابت خانوادگی با پرسش‌های حماسی شاهنامه | بازی. یادگیری. رشد',
  applicationName: 'هفت‌خوان یلدا',
  // the tab icon is the real brand mark: app/icon.png + app/apple-icon.png
}

export const viewport = {
  themeColor: '#45101D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject
          attributes like cz-shortcut-listen on <body> before React hydrates,
          which otherwise logs a hydration mismatch on every load */}
      <body suppressHydrationWarning>
        {/* one fixed layer for every page: the velvet never moves while the
            content scrolls (a fixed div, not background-attachment: fixed,
            which iOS Safari ignores) */}
        <div className="velvet-bg" aria-hidden="true">
          <span className="velvet-bg__fill" />
          <span className="velvet-bg__art" />
        </div>
        <Snowfall />
        <SoundManager />
        {children}
        <footer className="luko-site-footer">
          <a href="https://luko.ir/" target="_blank" rel="noopener noreferrer" aria-label="هفت‌خوان یلدا، قدرت‌گرفته از لوکو">
            <span>قدرت‌گرفته از لوکو</span>
            <span>ساخته‌شده با <b aria-label="عشق">🧡</b> در لوکو</span>
          </a>
        </footer>
      </body>
    </html>
  )
}
