import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono, Noto_Sans_SC } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const notoSansSC = Noto_Sans_SC({ subsets: ['latin'], variable: '--font-noto-sc' })

export const metadata: Metadata = {
  title: 'Nova Layer — 重塑价值流动的方式',
  description: 'Nova Layer 为开放经济打造下一代 Web3 基础设施。',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#101820',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} ${notoSansSC.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
