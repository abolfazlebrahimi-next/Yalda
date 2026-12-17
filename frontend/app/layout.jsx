import './globals.css'
import './design.css'
import './theme-light.css'
import { Snowfall } from '@/components/art'

export const metadata = {
  title: 'شاهنامه‌باز | نبرد قهرمانان — شب یلدا با لوکو',
  description: 'بازی چندنفره آنلاین شاهنامه برای شب یلدا؛ نبرد تن‌به‌تن و رقابت خانوادگی با پرسش‌های حماسی شاهنامه. میزبان: لوکو | بازی. یادگیری. رشد',
  applicationName: 'شاهنامه‌باز',
  icons: {
    icon: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="18" r="12" fill="#D62842"/><path d="M12 7l2-4 2 3 2-4 2 5z" fill="#E7B85B"/></svg>'),
  },
}

export const viewport = {
  themeColor: '#45101D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

const LUKO_URL = process.env.NEXT_PUBLIC_LUKO_URL || 'https://luko.ir'

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Snowfall />
        {children}
        <footer className="app-footer">
          میزبان: <b>لوکو</b> | بازی. یادگیری. رشد —{' '}
          <a href={LUKO_URL} target="_blank" rel="noreferrer">دنیای لوکو رو کشف کن</a>
        </footer>
      </body>
    </html>
  )
}
