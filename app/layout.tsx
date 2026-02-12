import type { Metadata, Viewport } from 'next'
import { Noto_Sans_TC, Noto_Sans_Mono } from 'next/font/google'

import './globals.css'

const _notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  variable: '--font-noto-sans-tc',
  weight: ['400', '500', '700'],
})

const _notoSansMono = Noto_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-noto-sans-mono',
})

export const metadata: Metadata = {
  title: '\u6CE8\u97F3 IVS \u7834\u97F3\u5B57\u5C0F\u5DE5\u5177',
  description: '\u4E00\u500B\u5354\u52A9\u6A19\u8A3B\u4E2D\u6587\u7834\u97F3\u5B57\u8B80\u97F3\u7684\u5DE5\u5177\uFF0C\u63A1\u7528 Unicode IVS \u6280\u8853\u78BA\u4FDD\u8B80\u97F3\u7DE8\u78BC\u6B63\u78BA\u5BEB\u5165\u526A\u8CBC\u7C3F\u3002',
}

export const viewport: Viewport = {
  themeColor: '#e8734a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-TW">
      <body className={`${_notoSansTC.variable} ${_notoSansMono.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
