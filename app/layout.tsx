import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://aryan-dongare.vercel.app'),
  title: 'Aryan Dongare — AI/ML Engineer',
  description:
    'Aryan Dongare is a final-year Computer Engineering student (CGPA 9.2/10) building intelligent systems with Machine Learning, Computer Vision, OCR, and Generative AI. Seeking AI/ML and Research internships.',
  keywords: [
    'Aryan Dongare',
    'AI/ML Engineer',
    'Machine Learning',
    'Computer Vision',
    'OCR',
    'Generative AI',
    'Research Internship',
    'Portfolio',
  ],
  authors: [{ name: 'Aryan Dongare' }],
  openGraph: {
    title: 'Aryan Dongare — AI/ML Engineer',
    description:
      'Building intelligent systems using Machine Learning, Computer Vision, OCR, and Generative AI.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aryan Dongare — AI/ML Engineer',
    description:
      'Building intelligent systems using Machine Learning, Computer Vision, OCR, and Generative AI.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b1220',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
