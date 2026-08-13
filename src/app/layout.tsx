import type { Metadata } from 'next'
import { DM_Sans, Newsreader } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Newsreader({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bernie Brunsdon | Frontend Developer and AI Automation Builder',
  description:
    'Self taught developer building modern web applications and AI powered automation systems that solve real business problems.',
  keywords: [
    'frontend developer',
    'web developer',
    'AI automation',
    'JavaScript',
    'portfolio',
    'Bernie Brunsdon',
  ],
  authors: [{ name: 'Bernie Brunsdon' }],
  creator: 'Bernie Brunsdon',
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    title: 'Bernie Brunsdon | Frontend Developer and AI Automation Builder',
    description:
      'Self taught developer building modern web applications and AI powered automation systems.',
    siteName: 'Bernie Brunsdon',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bernie Brunsdon | Frontend Developer and AI Automation Builder',
    description:
      'Self taught developer building modern web applications and AI powered automation systems.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
