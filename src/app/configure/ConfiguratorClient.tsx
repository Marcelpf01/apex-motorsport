'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Configuration Data ──────────────────────────────────────────── */
const PAINTS = [
  { id: 'gold',   name: 'Majestic Gold',   hex: '#B8903A', price: 0,    src: '/images/hero-car.png'  },
  { id: 'black',  name: 'Obsidian Black',  hex: '#0D0D0D', price: 2800, src: '/images/car-black.png' },
  { id: 'white',  name: 'Arctic White',    hex: '#F2F0ED', price: 3200, src: '/images/car-white.png' },
  { id: 'silver', name: 'Titanium Silver', hex: '#A8ABAE', price: 0,    src: '/images/car-silver.png'},
  { id: 'red',    name: 'Racing Red',      hex: '#8B1A1A', price: 4500, src: '/images/car-red.png'   },
] as const

const WHEELS = [
  { id: 'sport',   name: 'Apex Sport',       size: '20"', price: 0,      desc: 'Forged aluminium' },
  { id: 'aero',    name: 'Apex Aero',         size: '21"', price: 6400,   desc: 'Centre-lock Mg alloy' },
  { id: 'bespoke', name: 'Bespoke Edition',   size: '21"', price: 12800,  desc: 'Client-specified' },
] as const

const LEATHERS = [
  { id: 'espresso', name: 'Espresso',  hex: '#2A1A10', price: 0,     desc: 'Hand-dyed Connolly hide' },
  { id: 'ivory',    name: 'Ivory',     hex: '#E8DFC8', price: 3600,  desc: 'Bridge of Weir aniline' },
  { id: 'graphite', name: 'Graphite',  hex: '#2A2A2A', price: 2200,  desc: 'Nappa sport stitching' },
] as const

const TRIMS = [
  { id: 'carbon',  name: 'Carbon Fibre',      price: 0,    swatch: 'linear-gradient(135deg, #1a1a1a 0%, #2e2e2e 50%, #1a1a1a 100%)' },
  { id: 'walnut',  name: 'Open-Pore Walnut',  price: 2400, swatch: 'linear-gradient(135deg, #3d2510 0%, #6b4020 50%, #3d2510 100%)' },
  { id: 'piano',   name: 'Piano Black',       price: 1200, swatch: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 50%, #0a0a0a 100%)' },
] as const

const BASE_PRICE = 298000

const STEPS = ['Exterior', 'Wheels', 'Interior', 'Summary'] as const
type Step = typeof STEPS[number]

/* ── Formatter ───────────────────────────────────────────────────── */
const fmt = (n: number) =>
  '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })

/* ── Main Component ──────────────────────────────────────────────── */
export default function ConfiguratorClient() {
  const [step,    setStep]    = useState<Step>('Exterior')
  const [paint,   setPaint]   = useState(0)
  const [wheel,   setWheel]   = useState(0)
  const [leather, setLeather] = useState(0)
  const [trim,    setTrim]    = useState(0)

  const totalPrice = BASE_PRICE +
    PAINTS[paint].price + WHEELS[wheel].price +
    LEATHERS[leather].price + TRIMS[trim].price

  const stepIdx = STEPS.indexOf(step)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row pt-[68px]">

      {/* ── LEFT: Car visualisation ────────────────────────────── */}
      <div className="lg:sticky lg:top-[68px] lg:h-[calc(100vh-68px)] w-full lg:w-[55%] bg-obsidian flex flex-col">

        {/* Eyebrow */}
        <div className="flex items-center gap-3 px-8 pt-8 pb-0">
          <div className="w-5 h-px bg-amber/50" />
          <span className="font-mono text-[9px] text-titanium/25 uppercase tracking-[0.2em]">
            APEX GT-R · 2026 · Live Preview
          </span>
        </div>

        {/* Car image with CSS filter */}
        <div className="flex-1 relative flex items-center justify-center p-8">
          {/* Ghost numeral behind car */}
          <div
            className="absolute inset-0 flex items-center justify-center font-display text-pearl/[0.025] select-none pointer-events-none leading-none"
            style={{ fontSize: 'clamp(10rem, 22vw, 28rem)' }}
            aria-hidden
          >
            GT-R
          </div>

          {/* Animated car with CSS filter colour */}
          <AnimatePresence mode="wait">
            <motion.div
              key={paint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-2xl"
            >
              <Image
                src={PAINTS[paint].src}
                alt={`APEX GT-R — ${PAINTS[paint].name}`}
                width={1200}
                height={680}
                quality={95}
                className="w-full h-auto object-contain"
                style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.45))' }}
              />
              {/* Ground shadow */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[72%]"
                style={{
                  height: '14px',
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 72%)',
                  filter: 'blur(4px)',
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Active colour badge */}
          <div className="absolute bottom-8 left-8 flex items-center gap-2.5">
            <div
              className="w-4 h-4 rounded-full border border-white/10"
              style={{ backgroundColor: PAINTS[paint].hex }}
            />
            <span className="font-mono text-[9px] text-titanium/40 uppercase tracking-[0.18em]">
              {PAINTS[paint].name}
            </span>
          </div>
        </div>

        {/* Price total at bottom */}
        <div className="border-t border-apex-border/40 px-8 py-5 flex items-center justify-between">
          <div>
            <p className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.18em] mb-1">
              Configured Price
            </p>
            <p className="font-display text-pearl text-3xl font-light">
              {fmt(totalPrice)}
            </p>
          </div>
          {step === 'Summary' && (
            <Link
              href="/contact"
              className="flex items-center gap-2.5 px-6 py-3 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne hover:gap-3.5"
            >
              Request Build
              <span>→</span>
            </Link>
          )}
        </div>
      </div>

      {/* ── RIGHT: Configuration panel ─────────────────────────── */}
      <div className="w-full lg:w-[45%] bg-graphite border-l border-apex-border/40 flex flex-col">

        {/* Step navigation */}
        <div className="border-b border-apex-border/40 flex">
          {STEPS.map((s, i) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              className={[
                'flex-1 py-4 px-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-all duration-200 border-r border-apex-border/40 last:border-r-0 relative',
                s === step ? 'text-amber bg-amber/5' : 'text-titanium/30 hover:text-titanium/60',
                i < stepIdx ? 'text-titanium/50' : '',
              ].join(' ')}
            >
              {s}
              {s === step && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber" />
              )}
              {i < stepIdx && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-titanium/20" />
              )}
            </button>
          ))}
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="p-8"
            >

              {/* ── EXTERIOR ─────────────────────────── */}
              {step === 'Exterior' && (
                <div>
                  <h3 className="font-display text-pearl text-2xl font-light mb-1">Exterior Paint</h3>
                  <p className="font-sans text-titanium/35 text-sm mb-8">
                    Select your exterior colour programme.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {PAINTS.map((p, i) => (
                      <button
                        key={p.id}
                        onClick={() => setPaint(i)}
                        className={[
                          'flex items-center gap-4 px-4 py-3.5 border text-left transition-all duration-200',
                          i === paint
                            ? 'border-amber/60 bg-amber/5'
                            : 'border-apex-border/40 hover:border-apex-border',
                        ].join(' ')}
                      >
                        <div
                          className="w-7 h-7 rounded-full shrink-0 border border-white/10"
                          style={{ backgroundColor: p.hex }}
                        />
                        <div className="flex-1">
                          <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${i === paint ? 'text-amber' : 'text-titanium/70'}`}>
                            {p.name}
                          </span>
                        </div>
                        <span className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.12em]">
                          {p.price > 0 ? `+${fmt(p.price)}` : 'Included'}
                        </span>
                        {i === paint && <span className="text-amber text-xs ml-1">✓</span>}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep('Wheels')}
                    className="mt-8 w-full flex items-center justify-center gap-2.5 py-3.5 border border-amber/40 text-amber font-mono text-label uppercase tracking-[0.14em] hover:bg-amber/10 transition-all duration-200"
                  >
                    Continue to Wheels →
                  </button>
                </div>
              )}

              {/* ── WHEELS ───────────────────────────── */}
              {step === 'Wheels' && (
                <div>
                  <h3 className="font-display text-pearl text-2xl font-light mb-1">Wheel Architecture</h3>
                  <p className="font-sans text-titanium/35 text-sm mb-8">
                    Three wheel programmes. Each engineered to specification.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {WHEELS.map((w, i) => (
                      <button
                        key={w.id}
                        onClick={() => setWheel(i)}
                        className={[
                          'flex items-start gap-4 px-4 py-4 border text-left transition-all duration-200',
                          i === wheel
                            ? 'border-amber/60 bg-amber/5'
                            : 'border-apex-border/40 hover:border-apex-border',
                        ].join(' ')}
                      >
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${i === wheel ? 'border-amber' : 'border-apex-border'}`}>
                          <div className={`w-2 h-2 rounded-full ${i === wheel ? 'bg-amber' : 'bg-transparent'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${i === wheel ? 'text-amber' : 'text-titanium/70'}`}>
                              {w.name}
                            </span>
                            <span className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.12em]">
                              {w.size}
                            </span>
                          </div>
                          <span className="font-sans text-titanium/35 text-[11px]">{w.desc}</span>
                        </div>
                        <span className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.12em] shrink-0">
                          {w.price > 0 ? `+${fmt(w.price)}` : 'Included'}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-8">
                    <button onClick={() => setStep('Exterior')} className="flex-1 py-3.5 border border-apex-border/40 text-titanium/40 font-mono text-label uppercase tracking-[0.14em] hover:border-apex-border hover:text-titanium/60 transition-all duration-200">
                      ← Back
                    </button>
                    <button onClick={() => setStep('Interior')} className="flex-1 py-3.5 border border-amber/40 text-amber font-mono text-label uppercase tracking-[0.14em] hover:bg-amber/10 transition-all duration-200">
                      Interior →
                    </button>
                  </div>
                </div>
              )}

              {/* ── INTERIOR ─────────────────────────── */}
              {step === 'Interior' && (
                <div>
                  <h3 className="font-display text-pearl text-2xl font-light mb-1">Interior Programme</h3>
                  <p className="font-sans text-titanium/35 text-sm mb-7">
                    340 hours of handcraft. Choose your palette.
                  </p>

                  {/* Leather */}
                  <p className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.22em] mb-3">Primary Leather</p>
                  <div className="flex flex-col gap-2 mb-7">
                    {LEATHERS.map((l, i) => (
                      <button
                        key={l.id}
                        onClick={() => setLeather(i)}
                        className={[
                          'flex items-center gap-3.5 px-4 py-3 border text-left transition-all duration-200',
                          i === leather
                            ? 'border-amber/60 bg-amber/5'
                            : 'border-apex-border/40 hover:border-apex-border',
                        ].join(' ')}
                      >
                        <div className="w-6 h-6 rounded-full shrink-0 border border-white/10" style={{ backgroundColor: l.hex }} />
                        <div className="flex-1">
                          <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${i === leather ? 'text-amber' : 'text-titanium/65'}`}>{l.name}</span>
                          <span className="block font-sans text-titanium/30 text-[10px] mt-0.5">{l.desc}</span>
                        </div>
                        <span className="font-mono text-[9px] text-titanium/25 uppercase tracking-[0.12em]">
                          {l.price > 0 ? `+${fmt(l.price)}` : 'Standard'}
                        </span>
                        {i === leather && <span className="text-amber text-xs">✓</span>}
                      </button>
                    ))}
                  </div>

                  {/* Trim */}
                  <p className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.22em] mb-3">Trim Material</p>
                  <div className="grid grid-cols-3 gap-2 mb-8">
                    {TRIMS.map((t, i) => (
                      <button
                        key={t.id}
                        onClick={() => setTrim(i)}
                        className={[
                          'flex flex-col items-center gap-2 p-3 border transition-all duration-200',
                          i === trim ? 'border-amber/60' : 'border-apex-border/40 hover:border-apex-border',
                        ].join(' ')}
                      >
                        <div className="w-10 h-10 rounded-sm" style={{ background: t.swatch }} />
                        <span className={`font-mono text-[8px] uppercase tracking-[0.12em] text-center leading-tight ${i === trim ? 'text-amber' : 'text-titanium/35'}`}>
                          {t.name}
                        </span>
                        <span className="font-mono text-[8px] text-titanium/20 uppercase">
                          {t.price > 0 ? `+${fmt(t.price)}` : '—'}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep('Wheels')} className="flex-1 py-3.5 border border-apex-border/40 text-titanium/40 font-mono text-label uppercase tracking-[0.14em] hover:border-apex-border hover:text-titanium/60 transition-all duration-200">
                      ← Back
                    </button>
                    <button onClick={() => setStep('Summary')} className="flex-1 py-3.5 border border-amber/40 text-amber font-mono text-label uppercase tracking-[0.14em] hover:bg-amber/10 transition-all duration-200">
                      Review Summary →
                    </button>
                  </div>
                </div>
              )}

              {/* ── SUMMARY ──────────────────────────── */}
              {step === 'Summary' && (
                <div>
                  <h3 className="font-display text-pearl text-2xl font-light mb-1">Your Configuration</h3>
                  <p className="font-sans text-titanium/35 text-sm mb-8">
                    Review your APEX GT-R specification before requesting your build.
                  </p>

                  {/* Selected options */}
                  <div className="flex flex-col gap-0 mb-8 border border-apex-border/40">
                    {[
                      { label: 'Exterior Paint',    val: PAINTS[paint].name,   price: PAINTS[paint].price },
                      { label: 'Wheel Programme',   val: `${WHEELS[wheel].name} ${WHEELS[wheel].size}`, price: WHEELS[wheel].price },
                      { label: 'Primary Leather',   val: LEATHERS[leather].name, price: LEATHERS[leather].price },
                      { label: 'Trim Material',     val: TRIMS[trim].name,     price: TRIMS[trim].price },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between px-4 py-3.5 border-b border-apex-border/30 last:border-b-0">
                        <div>
                          <span className="font-mono text-[8px] text-titanium/25 uppercase tracking-[0.16em] block mb-0.5">{row.label}</span>
                          <span className="font-sans text-titanium/70 text-sm">{row.val}</span>
                        </div>
                        <span className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.12em]">
                          {row.price > 0 ? `+${fmt(row.price)}` : 'Included'}
                        </span>
                      </div>
                    ))}
                    {/* Total */}
                    <div className="flex items-center justify-between px-4 py-4 bg-amber/5 border-t border-amber/20">
                      <span className="font-mono text-[9px] text-amber uppercase tracking-[0.18em]">Total Configuration</span>
                      <span className="font-display text-pearl text-2xl font-light">{fmt(totalPrice)}</span>
                    </div>
                  </div>

                  {/* Production note */}
                  <div className="flex items-start gap-3 mb-8 p-4 border border-apex-border/30">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber/60 mt-1.5 shrink-0" />
                    <p className="font-sans text-titanium/40 text-xs leading-relaxed">
                      Your APEX GT-R will be one of 47 produced this year. Assembly begins 30 days after build approval. Estimated delivery: 14–18 months from commission.
                    </p>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/contact"
                      className="flex items-center justify-center gap-2.5 w-full py-4 bg-amber text-obsidian font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 hover:bg-champagne"
                    >
                      Request Your Build
                      <span>→</span>
                    </Link>
                    <button
                      onClick={() => setStep('Exterior')}
                      className="w-full py-3.5 border border-apex-border/40 text-titanium/40 font-mono text-label uppercase tracking-[0.14em] hover:border-apex-border hover:text-titanium/60 transition-all duration-200"
                    >
                      Modify Configuration
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
