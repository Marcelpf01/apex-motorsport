import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Playfair_Display, DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import ClientInit from '@/components/ClientInit'

/* ── Fonts ─────────────────────────────────────────────────────── */
const cormorant = Cormorant_Garamond({
  subsets:  ['latin'],
  weight:   ['300', '400', '600'],
  style:    ['normal', 'italic'],
  variable: '--font-display',
  display:  'swap',
})

const playfair = Playfair_Display({
  subsets:  ['latin'],
  weight:   ['400', '700', '900'],
  style:    ['normal', 'italic'],
  variable: '--font-editorial',
  display:  'swap',
})

const dmSans = DM_Sans({
  subsets:  ['latin'],
  weight:   ['300', '400', '500'],
  variable: '--font-sans',
  display:  'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets:  ['latin'],
  weight:   ['400', '500'],
  variable: '--font-mono',
  display:  'swap',
})

/* ── Metadata ──────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default:  'Apex Motorsport — Engineered Without Compromise',
    template: '%s | Apex Motorsport',
  },
  description:
    'Apex Motorsport is an ultra-luxury performance engineering house creating limited-production grand touring machines. 720 BHP. Hand assembled. Zero compromise.',
  keywords: [
    'Apex Motorsport', 'hypercar', 'grand tourer', 'luxury automotive',
    'performance engineering', 'GT-R', 'limited production',
  ],
  openGraph: {
    title:       'Apex Motorsport — Engineered Without Compromise',
    description: '720 BHP. Hand assembled. Zero compromise.',
    type:        'website',
    locale:      'en_GB',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  themeColor:   '#090909',
}

/* ── Root Layout ───────────────────────────────────────────────── */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-white text-ink font-sans antialiased">
        <ClientInit />
        {children}
      </body>
    </html>
  )
}
