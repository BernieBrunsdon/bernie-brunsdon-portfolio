import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bernie Brunsdon - AI Automation & Full-Stack Developer',
  description: 'Self-taught full-stack developer specializing in AI automations and web applications. Building scalable solutions with modern tech stack.',
  keywords: ['AI automation', 'full-stack developer', 'React', 'Next.js', 'TypeScript', 'AI tools', 'web development'],
  authors: [{ name: 'Bernie Brunsdon' }],
  creator: 'Bernie Brunsdon',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://berniebrunsdon.dev',
    title: 'Bernie Brunsdon - AI Automation & Full-Stack Developer',
    description: 'Self-taught full-stack developer specializing in AI automations and web applications.',
    siteName: 'Bernie Brunsdon Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bernie Brunsdon - AI Automation & Full-Stack Developer',
    description: 'Self-taught full-stack developer specializing in AI automations and web applications.',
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
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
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

