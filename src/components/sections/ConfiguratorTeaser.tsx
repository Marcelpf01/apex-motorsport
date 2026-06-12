'use client'
import { useState, useTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { PAINT_OPTIONS } from '@/lib/constants'
import SectionReveal from '@/components/ui/SectionReveal'

export default function ConfiguratorTeaser() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPending, startTransition]  = useTransition()

  const activeColor = PAINT_OPTIONS[activeIndex]

  return (
    <section className="relative bg-graphite py-24 md:py-36 overflow-hidden">

      {/* Section label */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-16">
        <div className="flex items-center gap-5">
          <div className="w-8 h-px bg-amber/60" />
          <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
            Make It Yours
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — car preview */}
          <SectionReveal direction="left">
            <div className="relative aspect-[4/3] bg-obsidian rounded-sm overflow-hidden">
              {/* Car image with CSS filter for color preview */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                >
                  <Image
                    src="/images/hero-car.png"
                    alt={`APEX GT-R in ${activeColor.name}`}
                    fill
                    quality={80}
                    className="object-contain object-center scale-90"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    style={{ filter: activeColor.filter }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Inner studio vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse 80% 70% at 50% 55%, transparent 30%, rgba(9,9,9,0.6) 68%, rgba(9,9,9,0.92) 100%)',
                }}
              />

              {/* Active color name badge */}
              <motion.div
                key={`badge-${activeIndex}`}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 py-2 bg-obsidian/70 backdrop-blur-sm border border-apex-border/60"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
              >
                <div
                  className="w-3 h-3 rounded-full border border-white/10 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                />
                <span className="font-mono text-pearl text-[10px] tracking-[0.18em] uppercase whitespace-nowrap">
                  {activeColor.name}
                </span>
              </motion.div>
            </div>
          </SectionReveal>

          {/* Right — copy + colour selector */}
          <SectionReveal direction="right" delay={0.1}>
            <h2 className="font-display text-display-md text-pearl mb-5 leading-[0.93]">
              Your vision.<br />
              <em className="text-champagne italic">Our craft.</em>
            </h2>

            <p className="text-titanium/55 text-subheading leading-relaxed mb-10 max-w-md">
              Eight hand-mixed exterior colours. Three wheel architectures.
              Three interior programmes. Each GT-R is a singular object —
              personalised at the point of commission.
            </p>

            {/* Colour swatches */}
            <div className="mb-4">
              <p className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.22em] mb-5">
                Exterior Paint
              </p>
              <div className="flex flex-wrap gap-3">
                {PAINT_OPTIONS.map((paint, i) => (
                  <button
                    key={paint.name}
                    onClick={() => startTransition(() => setActiveIndex(i))}
                    aria-label={`Select ${paint.name}`}
                    title={paint.name}
                    className={[
                      'w-8 h-8 rounded-full border-2 transition-all duration-200',
                      'hover:scale-110 active:scale-95',
                      i === activeIndex
                        ? 'border-amber scale-110 ring-1 ring-amber/40 ring-offset-2 ring-offset-graphite'
                        : 'border-white/10 hover:border-white/30',
                    ].join(' ')}
                    style={{ backgroundColor: paint.hex }}
                  />
                ))}
              </div>
              <p className="font-mono text-titanium/35 text-[10px] tracking-[0.16em] uppercase mt-4">
                {activeColor.name}
              </p>
            </div>

            {/* CTA */}
            <div className="mt-10 flex items-center gap-5">
              <Link
                href="/configure"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne hover:gap-3.5 active:scale-[0.98]"
              >
                Open Configurator
                <span aria-hidden>→</span>
              </Link>

              <Link
                href="/contact"
                className="font-mono text-label text-titanium/45 uppercase tracking-[0.14em] hover:text-champagne transition-colors duration-200"
              >
                Enquire
              </Link>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Decorative number */}
      <div
        className="absolute right-0 bottom-0 font-display text-[clamp(8rem,18vw,20rem)] font-light text-white/[0.022] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        03
      </div>
    </section>
  )
}
