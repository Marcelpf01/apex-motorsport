'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { TICKER_ITEMS } from '@/lib/constants'

gsap.registerPlugin(useGSAP)

/* Duplicate for seamless loop */
const ITEMS = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS]

function TickerItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2.5 shrink-0 px-8">
      <span className="font-mono text-titanium/35 text-[9px] uppercase tracking-[0.22em]">
        {label}
      </span>
      <span className="font-display text-pearl text-2xl font-light tracking-tight">
        {value}
      </span>
      <span className="font-mono text-titanium/20 text-xs mx-4">·</span>
    </div>
  )
}

export default function SpecsTicker() {
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const track = trackRef.current
    if (!track) return

    /* Width of one set of items (1/3 of total since we tripled) */
    const totalWidth = track.scrollWidth / 3

    gsap.set(track, { x: 0 })
    gsap.to(track, {
      x:        -totalWidth,
      duration: 32,
      ease:     'none',
      repeat:   -1,
    })
  }, {})

  return (
    <section className="relative bg-graphite border-y border-apex-border/50 py-5 overflow-hidden">

      {/* Left + right edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-graphite to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-graphite to-transparent z-10 pointer-events-none" />

      {/* Track */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {ITEMS.map((item, i) => (
            <TickerItem key={i} label={item.label} value={item.value} />
          ))}
        </div>
      </div>
    </section>
  )
}
