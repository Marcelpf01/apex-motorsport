'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { NAV_ITEMS } from '@/lib/constants'
import { ApexMonogram } from '@/components/ui/ApexLogo'

/* ── Live atelier clocks ─────────────────────────────────────────── */
const ATELIERS = [
  { city: 'London',  tz: 'Europe/London',  address: '14 Brook Street, Mayfair W1K 5DZ' },
  { city: 'Munich',  tz: 'Europe/Berlin',  address: 'Maximilianstraße 12, 80539' },
  { city: 'Dubai',   tz: 'Asia/Dubai',     address: 'DIFC, Gate Village Building 3' },
]

function LiveClock({ tz }: { tz: string }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString('en-GB', {
        timeZone: tz,
        hour:   '2-digit',
        minute: '2-digit',
        hour12: false,
      }))
    update()
    const id = setInterval(update, 10_000)
    return () => clearInterval(id)
  }, [tz])

  return (
    <span className="font-mono text-[9px] text-titanium/30 tracking-[0.14em]">
      {time}
    </span>
  )
}

/* ── Car silhouette SVG ──────────────────────────────────────────── */
function CarSilhouette() {
  return (
    <svg
      viewBox="0 0 1200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full opacity-[0.04]"
      aria-hidden
    >
      {/* Simplified Porsche 911 silhouette paths */}
      <path
        d="M160 160 C160 160 200 160 240 155 C260 152 280 148 300 142
           C330 134 355 122 380 112 C410 100 440 90 480 84
           C520 78 560 76 600 76 C640 76 680 77 720 80
           C760 83 800 88 830 96 C860 104 880 115 900 125
           C920 135 935 148 950 155 C965 160 990 160 1040 160
           L1040 168 C1020 168 1005 170 980 172
           C950 174 920 174 900 172 C890 171 882 170 875 168
           C865 166 858 162 848 158 C834 152 818 148 800 148
           C770 148 744 155 730 162 C720 167 710 170 700 170
           C680 170 665 165 650 158 C636 151 620 148 600 148
           C580 148 565 151 550 158 C535 165 520 170 500 170
           C490 170 480 167 470 162 C456 155 430 148 400 148
           C382 148 366 152 352 158 C342 162 335 166 325 168
           C318 170 310 171 300 172 C280 174 250 174 220 172
           C196 170 175 168 160 168 Z"
        fill="currentColor"
        className="text-titanium"
      />
    </svg>
  )
}

/* ── Footer ──────────────────────────────────────────────────────── */
export default function Footer() {
  const [email, setEmail]     = useState('')
  const [submitted, setSubmit] = useState(false)
  const year = new Date().getFullYear()

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmit(true)
  }

  return (
    <footer className="bg-obsidian">

      {/* Car silhouette divider */}
      <div className="w-full pt-12 px-0 overflow-hidden">
        <CarSilhouette />
      </div>

      {/* Brand statement */}
      <div className="border-t border-apex-border/30 text-center py-16 md:py-20 px-8">
        <p className="font-mono text-[9px] text-titanium/25 uppercase tracking-[0.3em] mb-5">
          Est. London, 2018
        </p>
        <h2
          className="font-display text-pearl leading-[0.90] mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)' }}
        >
          Engineered Without<br />
          <em className="text-champagne italic">Compromise.</em>
        </h2>
        <p className="font-sans text-titanium/35 text-sm max-w-xs mx-auto leading-relaxed mb-10">
          47 vehicles. 340 hours each. No shortcuts, no exceptions.
        </p>
        <Link
          href="/configure"
          className="inline-flex items-center gap-3 px-9 py-4 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne hover:gap-4"
        >
          Begin Your Build
          <span>→</span>
        </Link>
      </div>

      {/* Main footer grid */}
      <div className="border-t border-apex-border/30 max-w-screen-xl mx-auto px-8 md:px-14 lg:px-20 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand + newsletter */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <ApexMonogram size={28} theme="gold" />
            <div>
              <div className="font-display text-pearl tracking-[0.2em] text-sm font-light">APEX</div>
              <div className="font-mono text-titanium/30 tracking-[0.3em] text-[7px] uppercase">MOTORSPORT</div>
            </div>
          </div>
          <p className="text-titanium/35 text-xs leading-relaxed mb-6 max-w-[180px]">
            Ultra-luxury performance vehicles.<br />Mayfair, London.
          </p>

          {/* Newsletter */}
          {submitted ? (
            <p className="font-mono text-[9px] text-amber uppercase tracking-[0.16em]">
              Thank you. We'll be in touch.
            </p>
          ) : (
            <form onSubmit={handleNewsletter} className="flex flex-col gap-2">
              <p className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.2em] mb-1">
                Atelier Updates
              </p>
              <div className="flex gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-graphite border border-apex-border/40 px-3 py-2.5 font-mono text-[10px] text-titanium/70 placeholder:text-titanium/20 focus:outline-none focus:border-amber/40 transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="px-3 py-2.5 bg-apex-border/60 border border-apex-border/40 border-l-0 text-titanium/40 font-mono text-[10px] hover:bg-amber/10 hover:text-amber hover:border-amber/30 transition-all duration-200"
                >
                  →
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Navigation */}
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-titanium/25 mb-5">
            Explore
          </p>
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-titanium/50 text-sm hover:text-pearl transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/configure" className="text-amber/70 text-sm hover:text-amber transition-colors duration-200">
                Configure
              </Link>
            </li>
          </ul>
        </div>

        {/* Ateliers with live time */}
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-titanium/25 mb-5">
            Ateliers
          </p>
          <ul className="flex flex-col gap-5">
            {ATELIERS.map((loc) => (
              <li key={loc.city}>
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-pearl text-sm font-medium">{loc.city}</p>
                  <LiveClock tz={loc.tz} />
                </div>
                <p className="text-titanium/30 text-[11px] leading-snug">{loc.address}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-titanium/25 mb-5">
            Legal
          </p>
          <ul className="flex flex-col gap-3">
            {['Privacy Policy', 'Cookie Policy', 'Terms & Conditions', 'Press Media'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-titanium/35 text-sm hover:text-titanium transition-colors duration-200">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-apex-border/20 px-8 md:px-14 lg:px-20 py-5 max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[0.6rem] text-titanium/20 tracking-[0.15em] uppercase">
          © {year} Apex Motorsport Ltd. All rights reserved.
        </p>
        <p className="font-mono text-[0.6rem] text-titanium/15 tracking-[0.1em] uppercase">
          Fictional brand — portfolio project
        </p>
      </div>
    </footer>
  )
}
