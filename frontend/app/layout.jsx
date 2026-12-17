import './globals.css'
import './design.css'
import './theme-light.css'
import { Snowfall } from '@/components/art'

export const metadata = {
  title: 'شاهنامه‌باز | نبرد قهرمانان — شب یلدا',
  description: 'بازی چندنفره آنلاین شاهنامه برای شب یلدا؛ نبرد تن‌به‌تن و رقابت خانوادگی با پرسش‌های حماسی شاهنامه | بازی. یادگیری. رشد',
  applicationName: 'شاهنامه‌باز',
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
      <body>
        <Snowfall />
        {children}
      </body>
    </html>
  )
}
