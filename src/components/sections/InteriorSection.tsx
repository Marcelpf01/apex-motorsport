'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import SectionReveal from '@/components/ui/SectionReveal'

const LEATHER_OPTIONS = [
  { id: 'espresso', name: 'Espresso', hex: '#2A1A10', desc: 'Deep tobacco — hand-dyed Connolly hide',   src: '/images/interior-espresso.jpg' },
  { id: 'ivory',    name: 'Ivory',    hex: '#E8DFC8', desc: 'Warm bone — sourced from Bridge of Weir',  src: '/images/interior-ivory.jpg'    },
  { id: 'graphite', name: 'Graphite', hex: '#2A2A2A', desc: 'Carbon black — Nappa, sport stitching',    src: '/images/interior-graphite.jpg' },
] as const

const TRIM_OPTIONS = [
  { id: 'carbon',  name: 'Carbon Fibre',   hex: '#1A1A1A', swatch: 'linear-gradient(135deg, #1a1a1a 0%, #2e2e2e 50%, #1a1a1a 100%)' },
  { id: 'walnut',  name: 'Open-Pore Walnut', hex: '#5C3A1E', swatch: 'linear-gradient(135deg, #3d2510 0%, #6b4020 50%, #3d2510 100%)' },
  { id: 'piano',   name: 'Piano Black',    hex: '#0A0A0A', swatch: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 50%, #0a0a0a 100%)' },
] as const

const CALLOUTS = [
  { label: 'Stitching',      detail: 'Wax-thread double',   x: '28%', y: '35%' },
  { label: 'Steering Wheel', detail: 'Full Alcantara wrap', x: '18%', y: '62%' },
  { label: 'Instrument Pod', detail: 'Milled aluminium',    x: '72%', y: '28%' },
  { label: 'Centre Console', detail: 'Floating billet',     x: '55%', y: '70%' },
] as const

export default function InteriorSection() {
  const [leather, setLeather] = useState(0)
  const [trim,    setTrim]    = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section className="bg-graphite border-t border-apex-border/50">

      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pt-20 md:pt-28 pb-14">
        <SectionReveal direction="up">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-8 h-px bg-amber/60" />
            <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
              Interior
            </span>
          </div>
          <h2 className="font-display text-display-md text-pearl leading-[0.92]">
            The Crafted<br />
            <em className="text-champagne italic">Cockpit.</em>
          </h2>
        </SectionReveal>
      </div>

      {/* Grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">

          {/* ── INTERIOR IMAGE + CALLOUTS ──────────────────────── */}
          <SectionReveal direction="left">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">

              {/* Per-leather interior photo — crossfades on selection */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={LEATHER_OPTIONS[leather].id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={LEATHER_OPTIONS[leather].src}
                    alt={`APEX GT-R ${LEATHER_OPTIONS[leather].name} interior`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Leather tint overlay — keeps interactive feel */}
              <div
                className="absolute inset-0 transition-all duration-600"
                style={{
                  background: `linear-gradient(135deg,
                    ${LEATHER_OPTIONS[leather].hex}22 0%,
                    transparent 60%)`,
                }}
              >
                {/* legacy placeholder kept for diff — remove block below */}
                <div
                  className="absolute inset-0 opacity-0"
                  style={{
                    background: `repeating-linear-gradient(
                      ${leather === 1 ? '0deg' : '90deg'},
                      ${LEATHER_OPTIONS[leather].hex}80 0px,
                      transparent 2px,
                      transparent 20px,
                      ${LEATHER_OPTIONS[leather].hex}40 22px
                    )`,
                  }}
                />
              </div>

              {/* Interior rim-light effect */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 80% 60% at 80% 20%, rgba(201,168,126,0.12) 0%, transparent 65%)',
                }}
              />

              {/* Callout annotations */}
              {CALLOUTS.map((c, i) => (
                <button
                  key={c.label}
                  className="absolute group/callout"
                  style={{ left: c.x, top: c.y, transform: 'translate(-50%, -50%)' }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Dot */}
                  <div className="relative w-4 h-4 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-amber z-10 relative transition-transform duration-200 group-hover/callout:scale-125" />
                    <div className="absolute w-4 h-4 rounded-full border border-amber/50 animate-ping" style={{ animationDuration: '2.5s' }} />
                  </div>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {hovered === i && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3.5 py-2 bg-obsidian/90 backdrop-blur-sm border border-apex-border/60 whitespace-nowrap pointer-events-none"
                      >
                        <p className="font-mono text-pearl text-[10px] tracking-[0.15em] uppercase">{c.label}</p>
                        <p className="font-sans text-titanium/60 text-[11px] mt-0.5">{c.detail}</p>
                        {/* Arrow */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-apex-border/60" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              ))}

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="font-mono text-titanium/30 text-[9px] uppercase tracking-[0.18em]">
                  {LEATHER_OPTIONS[leather].name} · {TRIM_OPTIONS[trim].name}
                </span>
                <span className="font-mono text-titanium/20 text-[9px] uppercase tracking-[0.18em]">
                  Interior Preview
                </span>
              </div>
            </div>
          </SectionReveal>

          {/* ── OPTIONS PANEL ───────────────────────────────────── */}
          <SectionReveal direction="right" delay={0.1}>

            <p className="font-sans text-titanium/55 text-sm leading-relaxed mb-10 max-w-sm">
              Every surface chosen by hand. Our artisans spend an average of
              340 hours on each interior — an act of craft, not assembly.
            </p>

            {/* Leather selector */}
            <div className="mb-9">
              <p className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.22em] mb-4">
                Primary Leather
              </p>
              <div className="flex flex-col gap-2.5">
                {LEATHER_OPTIONS.map((opt, i) => (
                  <button
                    key={opt.id}
                    onClick={() => setLeather(i)}
                    className={[
                      'flex items-center gap-4 px-4 py-3 border text-left transition-all duration-200',
                      i === leather
                        ? 'border-amber/50 bg-amber/5'
                        : 'border-apex-border/40 hover:border-apex-border',
                    ].join(' ')}
                  >
                    <div
                      className="w-6 h-6 rounded-full shrink-0 border border-white/10"
                      style={{ backgroundColor: opt.hex }}
                    />
                    <div className="flex flex-col">
                      <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${i === leather ? 'text-amber' : 'text-titanium/70'}`}>
                        {opt.name}
                      </span>
                      <span className="font-sans text-titanium/30 text-[11px] mt-0.5">{opt.desc}</span>
                    </div>
                    {i === leather && (
                      <span className="ml-auto text-amber text-xs">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Trim selector */}
            <div className="mb-10">
              <p className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.22em] mb-4">
                Trim Material
              </p>
              <div className="grid grid-cols-3 gap-3">
                {TRIM_OPTIONS.map((opt, i) => (
                  <button
                    key={opt.id}
                    onClick={() => setTrim(i)}
                    className={[
                      'flex flex-col items-center gap-2.5 p-3 border transition-all duration-200',
                      i === trim
                        ? 'border-amber/50'
                        : 'border-apex-border/40 hover:border-apex-border',
                    ].join(' ')}
                  >
                    <div
                      className="w-10 h-10 rounded-sm"
                      style={{ background: opt.swatch }}
                    />
                    <span className={`font-mono text-[8px] uppercase tracking-[0.14em] text-center leading-tight ${i === trim ? 'text-amber' : 'text-titanium/40'}`}>
                      {opt.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hairline */}
            <div className="h-px bg-apex-border/50 mb-8" />

            {/* CTA */}
            <Link
              href="/configure"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne hover:gap-3.5 active:scale-[0.98]"
            >
              Configure Interior
              <span aria-hidden>→</span>
            </Link>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
