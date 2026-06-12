'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import SectionReveal from '@/components/ui/SectionReveal'

/* ── Paint palette ──────────────────────────────────────────────── */
const PAINTS = [
  {
    id:          'obsidian',
    name:        'Obsidian Black',
    code:        'AM-01',
    hex:         '#0D0D0D',
    src:         '/images/car-black.png',
    description: 'Pure carbonised darkness. Absorbs light completely, reveals form through shadow alone.',
  },
  {
    id:          'white',
    name:        'Arctic White',
    code:        'AM-02',
    hex:         '#F2F0ED',
    src:         '/images/car-white.png',
    description: 'Glacial clarity. Each panel a mirror of the sky, the road, the world around it.',
  },
  {
    id:          'silver',
    name:        'Titanium Silver',
    code:        'AM-03',
    hex:         '#A8ABAE',
    src:         '/images/car-silver.png',
    description: 'Cold precision. The finish of aerospace components translated to bodywork.',
  },
  {
    id:          'gold',
    name:        'Majestic Gold',
    code:        'AM-04',
    hex:         '#C89B5A',
    src:         '/images/hero-car.png',
    description: 'The signature colour. A hand-mixed metallic that shifts from amber to copper under light.',
  },
  {
    id:          'red',
    name:        'Racing Red',
    code:        'AM-05',
    hex:         '#8B1A1A',
    src:         '/images/car-red.png',
    description: 'Uncompromised intent. The colour of competition, rendered in deepest Bordeaux.',
  },
] as const

export default function ColorConfigurator() {
  const [active, setActive] = useState(3) /* default: Majestic Gold */

  const paint = PAINTS[active]

  return (
    <section className="bg-white border-t border-light-rule">

      {/* Section header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pt-20 pb-12">
        <SectionReveal direction="up">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-6 h-px bg-gold/80" />
                <span className="font-mono text-label text-mist uppercase tracking-[0.22em]">
                  Exterior Colour
                </span>
              </div>
              <h2 className="font-display text-display-md text-ink leading-[0.92]">
                Define Your GT-R.
              </h2>
            </div>
            <p className="text-smoke text-sm max-w-xs leading-relaxed font-sans">
              Five hand-mixed exterior colours. Each unique in character, unified by obsessive finish quality.
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* Main configurator grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-0 items-end">

          {/* ── VEHICLE PREVIEW ─────────────────────────────────── */}
          <div className="relative flex items-end justify-center pb-0" style={{ minHeight: 'clamp(240px,34vw,480px)' }}>

            {/* Studio floor reflection gradient */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] pointer-events-none"
              style={{
                height: '60px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.06) 0%, transparent 100%)',
                filter: 'blur(6px)',
              }}
            />

            {/* Car image with animated filter transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={paint.id}
                className="relative w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              >
                <Image
                  src={paint.src}
                  alt={`APEX GT-R in ${paint.name}`}
                  width={1200}
                  height={680}
                  quality={90}
                  className="w-full h-auto object-contain"
                  style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.16))' }}
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </motion.div>
            </AnimatePresence>

            {/* Active colour badge */}
            <motion.div
              key={`badge-${paint.id}`}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 px-5 py-2.5 bg-white border border-light-rule shadow-sm"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <div
                className="w-3 h-3 rounded-full border border-black/10 shrink-0"
                style={{ backgroundColor: paint.hex }}
              />
              <span className="font-mono text-ink text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">
                {paint.name}
              </span>
              <span className="font-mono text-mist text-[9px] tracking-[0.14em] uppercase">
                {paint.code}
              </span>
            </motion.div>
          </div>

          {/* ── OPTIONS PANEL ───────────────────────────────────── */}
          <SectionReveal direction="right" delay={0.1} className="lg:pl-12 xl:pl-16 pt-10 lg:pt-0 pb-10">

            {/* Swatch grid */}
            <div className="mb-8">
              <p className="font-mono text-[9px] text-mist uppercase tracking-[0.22em] mb-5">
                Select Colour
              </p>
              <div className="flex items-center gap-4 flex-wrap">
                {PAINTS.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => setActive(i)}
                    aria-label={p.name}
                    title={p.name}
                    className={[
                      'w-9 h-9 rounded-full transition-all duration-200 relative',
                      'hover:scale-110 active:scale-95 focus-visible:outline-none',
                      i === active
                        ? 'scale-110 ring-2 ring-offset-2 ring-gold'
                        : 'ring-1 ring-black/10 hover:ring-black/20',
                    ].join(' ')}
                    style={{ backgroundColor: p.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Active colour detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={paint.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y:  0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-display text-ink text-3xl font-light leading-tight mb-1">
                  {paint.name}
                </p>
                <p className="font-mono text-mist text-[9px] uppercase tracking-[0.22em] mb-5">
                  Code {paint.code} · Exterior Metallic
                </p>
                <p className="font-sans text-smoke text-sm leading-relaxed mb-8 max-w-[300px]">
                  {paint.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Hairline rule */}
            <div className="h-px w-full bg-light-rule mb-8" />

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <Link
                href="/configure"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-ink text-white font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-gold hover:gap-3.5 active:scale-[0.98]"
              >
                Open Full Configurator
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-light-rule text-smoke font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:border-gold/50 hover:text-gold active:scale-[0.98]"
              >
                Request Commission
              </Link>
            </div>

            {/* Note */}
            <p className="font-mono text-[9px] text-mist/60 uppercase tracking-[0.14em] mt-5 leading-relaxed">
              Colour representation is indicative. Final finish viewed in person at your atelier appointment.
            </p>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
