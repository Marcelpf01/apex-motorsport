'use client'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

/* ── Panel-specific SVG decoration components ─────────────────── */

function AeroLines({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 900 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Aero streamlines — 10 flowing Bézier curves */}
      {[0,1,2,3,4,5,6,7,8,9].map(n => (
        <path
          key={n}
          d={`M -40 ${80 + n * 52} C 200 ${78 + n * 52}, 420 ${60 + n * 56 + (n % 3) * 12}, 600 ${72 + n * 52} S 820 ${82 + n * 50}, 940 ${76 + n * 52}`}
          stroke={accent}
          strokeWidth="0.6"
          strokeOpacity={0.06 + (n === 4 || n === 5 ? 0.06 : 0)}
        />
      ))}
      {/* Tight cluster of 4 lines for the car underside  */}
      {[0,1,2,3].map(n => (
        <path
          key={`tight-${n}`}
          d={`M 260 ${310 + n * 8} C 380 ${298 + n * 8}, 520 ${322 + n * 8}, 700 ${306 + n * 8}`}
          stroke={accent}
          strokeWidth="0.8"
          strokeOpacity={0.12}
        />
      ))}
      {/* Rear diffuser fan */}
      {[-2,-1,0,1,2].map(n => (
        <line
          key={`fan-${n}`}
          x1="680" y1="340"
          x2={820 + n * 18} y2={260 + Math.abs(n) * 24}
          stroke={accent}
          strokeWidth="0.7"
          strokeOpacity={0.09}
        />
      ))}
      {/* Measurement dash */}
      <line x1="100" y1="520" x2="700" y2="520" stroke={accent} strokeWidth="0.5" strokeOpacity="0.08" strokeDasharray="4 8" />
      <line x1="100" y1="515" x2="100" y2="525" stroke={accent} strokeWidth="0.7" strokeOpacity="0.12" />
      <line x1="700" y1="515" x2="700" y2="525" stroke={accent} strokeWidth="0.7" strokeOpacity="0.12" />
      {/* Corner grid marks */}
      <rect x="820" y="60" width="50" height="50" stroke={accent} strokeWidth="0.5" strokeOpacity="0.06" fill="none" />
      <line x1="845" y1="60" x2="845" y2="110" stroke={accent} strokeWidth="0.4" strokeOpacity="0.05" />
      <line x1="820" y1="85" x2="870" y2="85" stroke={accent} strokeWidth="0.4" strokeOpacity="0.05" />
    </svg>
  )
}

function PowertrainRings({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 900 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Concentric precision circles — engine cross-section */}
      {[220,180,140,100,60,30].map((r, idx) => (
        <circle key={r} cx="720" cy="300" r={r} stroke={accent} strokeWidth={idx === 0 ? 0.5 : 0.4} strokeOpacity={0.05 + idx * 0.015} />
      ))}
      {/* Crosshair through center */}
      <line x1="720" y1="60" x2="720" y2="540" stroke={accent} strokeWidth="0.4" strokeOpacity="0.06" />
      <line x1="480" y1="300" x2="960" y2="300" stroke={accent} strokeWidth="0.4" strokeOpacity="0.06" />
      {/* Rotational division marks at 30° intervals */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const angle = (idx / 12) * Math.PI * 2
        const x1 = 720 + Math.cos(angle) * 175
        const y1 = 300 + Math.sin(angle) * 175
        const x2 = 720 + Math.cos(angle) * 225
        const y2 = 300 + Math.sin(angle) * 225
        return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="0.6" strokeOpacity="0.07" />
      })}
      {/* Flat-six cylinder arrangement (top view) */}
      {[-2,-1,0,1,2].map(n => (
        <rect key={n} x={680 + n * 22} y={140} width="14" height="26" rx="2"
          stroke={accent} strokeWidth="0.5" strokeOpacity="0.08" fill="none" />
      ))}
      {/* Connecting rod schematic */}
      <line x1="380" y1="200" x2="480" y2="300" stroke={accent} strokeWidth="0.5" strokeOpacity="0.07" />
      <line x1="480" y1="300" x2="400" y2="400" stroke={accent} strokeWidth="0.5" strokeOpacity="0.07" />
      <circle cx="380" cy="200" r="6" stroke={accent} strokeWidth="0.6" strokeOpacity="0.09" />
      <circle cx="400" cy="400" r="6" stroke={accent} strokeWidth="0.6" strokeOpacity="0.09" />
      <circle cx="480" cy="300" r="4" stroke={accent} strokeWidth="0.6" strokeOpacity="0.09" />
      {/* Tolerance measurement grid */}
      <line x1="60" y1="460" x2="340" y2="460" stroke={accent} strokeWidth="0.4" strokeOpacity="0.06" strokeDasharray="3 6" />
      <text x="180" y="455" fill={accent} fillOpacity="0.08" fontSize="8" fontFamily="monospace" textAnchor="middle">±0.003 mm</text>
    </svg>
  )
}

function CraftsmanshipWeave({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 900 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Diamond stitch grid — seat pattern */}
      {Array.from({ length: 9 }).map((_, row) =>
        Array.from({ length: 14 }).map((_, col) => {
          const cx = 460 + col * 36 + (row % 2) * 18
          const cy = 60 + row * 54
          return (
            <polygon
              key={`${row}-${col}`}
              points={`${cx},${cy - 18} ${cx + 14},${cy} ${cx},${cy + 18} ${cx - 14},${cy}`}
              stroke={accent}
              strokeWidth="0.5"
              strokeOpacity={0.055}
              fill="none"
            />
          )
        })
      )}
      {/* Wax-thread stitch lines — horizontal */}
      {[200, 254, 308, 362, 416].map(y => (
        Array.from({ length: 22 }).map((_, i) => (
          <line key={`${y}-${i}`}
            x1={20 + i * 20} y1={y}
            x2={28 + i * 20} y2={y}
            stroke={accent} strokeWidth="1.2" strokeOpacity="0.07"
          />
        ))
      ))}
      {/* Stitch cross marks */}
      {[1,2,3,4,5].map(row =>
        [1,2,3,4,5,6].map(col => {
          const x = 30 + col * 60
          const y = 180 + row * 56
          return (
            <g key={`cross-${row}-${col}`}>
              <line x1={x-5} y1={y-5} x2={x+5} y2={y+5} stroke={accent} strokeWidth="0.6" strokeOpacity="0.07" />
              <line x1={x+5} y1={y-5} x2={x-5} y2={y+5} stroke={accent} strokeWidth="0.6" strokeOpacity="0.07" />
            </g>
          )
        })
      )}
      {/* Leather panel seam */}
      <path d="M 60 100 L 60 500 Q 60 520 80 520 L 380 520" stroke={accent} strokeWidth="0.8" strokeOpacity="0.09" fill="none" />
      {/* Piping detail */}
      <path d="M 62 100 L 62 498 Q 62 516 80 516 L 380 516" stroke={accent} strokeWidth="0.3" strokeOpacity="0.06" fill="none" strokeDasharray="2 4" />
    </svg>
  )
}

/* ── Additional spec rows per panel ───────────────────────────── */
const PANEL_SPECS = [
  [
    { label: 'Drag coefficient',  value: '0.28 Cd'   },
    { label: 'Active rear wing',  value: '60 ms'     },
    { label: 'Front splitter',    value: '—6° AoA'   },
    { label: 'Underbody floor',   value: 'Full flat'  },
  ],
  [
    { label: 'Displacement',  value: '4.0 L'      },
    { label: 'Architecture',  value: 'Flat-six'   },
    { label: 'Induction',     value: 'Twin-turbo' },
    { label: 'Red-line',      value: '9,200 rpm'  },
  ],
  [
    { label: 'Annual output',   value: '47 units'    },
    { label: 'Interior hours',  value: '140 HRS'     },
    { label: 'Stitch source',   value: 'London, 1897' },
    { label: 'Hide origin',     value: 'Bridge of Weir' },
  ],
]

const PANELS = [
  {
    num:       '01',
    category:  'Aerodynamics',
    title:     'Shaped\nBy Wind.',
    stat:      '342',
    statUnit:  'KG',
    statLabel: 'Downforce at 200 mph',
    desc:      'Every surface is a functional aerodynamic element. The rear diffuser generates 342 kg of downforce at speed — precision-engineered, not estimated.',
    bgColor:   'linear-gradient(135deg, #0a0805 0%, #161008 50%, #1a1408 100%)',
    accent:    '#C89B5A',
    Art:       AeroLines,
  },
  {
    num:       '02',
    category:  'Powertrain',
    title:     '720 BHP.\nZero Apology.',
    stat:      '280',
    statUnit:  'HRS',
    statLabel: 'To build one engine',
    desc:      'Hand-assembled 4.0L twin-turbo flat-six. Tolerances measured in microns — not millimetres. Twin ceramic turbines. Titanium exhaust manifold.',
    bgColor:   'linear-gradient(135deg, #080810 0%, #0c0e18 50%, #090b14 100%)',
    accent:    '#BFC2C5',
    Art:       PowertrainRings,
  },
  {
    num:       '03',
    category:  'Craftsmanship',
    title:     'Made\nBy Hand.',
    stat:      '340',
    statUnit:  'HRS',
    statLabel: 'Assembly per vehicle',
    desc:      "Forty-seven GT-Rs per year. Each requiring 340 hours of skilled hands. Wax-thread double stitching, sourced from London's oldest leather atelier since 1897.",
    bgColor:   'linear-gradient(135deg, #0d0908 0%, #140c08 50%, #0d0908 100%)',
    accent:    '#C9A87E',
    Art:       CraftsmanshipWeave,
  },
] as const

export default function EngineeringStory() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef     = useRef<HTMLDivElement>(null)
  const progressRef  = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.innerWidth < 1024) return

    const totalShift = (PANELS.length - 1) * window.innerWidth

    gsap.to(trackRef.current, {
      x: () => -totalShift,
      ease: 'none',
      scrollTrigger: {
        trigger:             containerRef.current,
        start:               'top top',
        end:                 () => `+=${totalShift}`,
        pin:                 true,
        scrub:               1.2,
        anticipatePin:       1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleX: self.progress })
          }
        },
      },
    })

    /* No per-panel fade-ins — content is always visible, horizontal slide is the reveal */
  }, { scope: containerRef, dependencies: [] })

  return (
    <div ref={containerRef} className="relative bg-obsidian overflow-hidden">

      {/* Progress line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-apex-border/40 z-20">
        <div ref={progressRef} className="h-full bg-amber origin-left" style={{ transform: 'scaleX(0)' }} />
      </div>

      {/* Section label */}
      <div className="absolute top-[68px] left-8 md:left-20 z-30 flex items-center gap-3 pt-8">
        <div className="w-6 h-px bg-amber/50" />
        <span className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.22em]">Engineering Story</span>
      </div>

      {/* Scrolling track */}
      <div ref={trackRef} className="flex" style={{ width: `${PANELS.length * 100}vw` }}>
        {PANELS.map((panel, i) => {
          const specs = PANEL_SPECS[i]
          return (
            <div
              key={panel.num}
              className={`eng-panel-${i} relative w-screen h-screen overflow-hidden flex flex-col`}
            >
              {/* Background gradient */}
              <div className="absolute inset-0" style={{ background: panel.bgColor }} />

              {/* Fine grid */}
              <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                  backgroundImage: `linear-gradient(${panel.accent}80 1px, transparent 1px), linear-gradient(90deg, ${panel.accent}80 1px, transparent 1px)`,
                  backgroundSize: '60px 60px',
                }}
              />

              {/* Panel-specific SVG art */}
              <panel.Art accent={panel.accent} />

              {/* Ghost numeral — bottom-right anchor */}
              <div
                className="absolute right-[-4%] bottom-[-12%] font-editorial font-black leading-none select-none pointer-events-none"
                style={{
                  fontSize: 'clamp(22rem, 42vw, 52rem)',
                  color: 'transparent',
                  WebkitTextStroke: `1px ${panel.accent}18`,
                }}
                aria-hidden
              >
                {panel.num}
              </div>

              {/* ── TOP ROW — always visible ─────────────────────── */}
              <div className="relative z-10 flex items-end justify-between px-8 md:px-14 lg:px-20 pt-28 pb-6">
                {/* Category in large editorial stroke text */}
                <div
                  className="font-editorial font-black leading-none select-none pointer-events-none"
                  style={{
                    fontSize: 'clamp(2.8rem, 5.5vw, 6.5rem)',
                    color: 'transparent',
                    WebkitTextStroke: `1px ${panel.accent}28`,
                    letterSpacing: '-0.04em',
                  }}
                  aria-hidden
                >
                  {panel.category.toUpperCase()}
                </div>

                {/* Counter */}
                <div className="hidden lg:flex items-center gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em]" style={{ color: panel.accent + '40' }}>
                    {panel.num} / 03
                  </span>
                  <div className="w-20 h-px" style={{ background: panel.accent + '16' }} />
                </div>
              </div>

              {/* ── MAIN CONTENT ─────────────────────────────────── */}
              <div className="relative z-10 flex-1 flex items-center px-8 md:px-14 lg:px-20">
                <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-20 items-end">

                  {/* Left: eyebrow + giant heading + desc + CTA */}
                  <div>
                    <div className={`eng-reveal flex items-center gap-4 mb-6`}>
                      <div className="w-8 h-px" style={{ background: panel.accent + '70' }} />
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: panel.accent + '55' }}>
                        {panel.num} · {panel.category}
                      </span>
                    </div>

                    <h2
                      className={`eng-reveal font-display text-pearl leading-[0.86] mb-8 whitespace-pre-line`}
                      style={{ fontSize: 'clamp(4rem, 8.5vw, 10rem)' }}
                    >
                      {panel.title}
                    </h2>

                    <p className={`eng-reveal font-sans text-titanium/40 text-sm leading-relaxed max-w-[380px] mb-8`}>
                      {panel.desc}
                    </p>

                    <Link
                      href="/configure"
                      className={`eng-reveal inline-flex items-center gap-2.5 font-mono text-label uppercase tracking-[0.18em] transition-colors duration-200 hover:gap-4`}
                      style={{ color: panel.accent + 'bb' }}
                    >
                      Explore Further <span aria-hidden>→</span>
                    </Link>
                  </div>

                  {/* Right: dominant stat */}
                  <div className={`eng-reveal text-right shrink-0`}>
                    <div
                      className="font-display font-light leading-none"
                      style={{ fontSize: 'clamp(6rem, 14vw, 18rem)', color: panel.accent }}
                    >
                      {panel.stat}
                    </div>
                    <div className="flex items-center gap-3 justify-end mt-2 mb-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em]" style={{ color: panel.accent + '55' }}>
                        {panel.statUnit}
                      </span>
                      <div className="w-14 h-px" style={{ background: panel.accent + '25' }} />
                    </div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-titanium/22">
                      {panel.statLabel}
                    </p>
                  </div>

                </div>
              </div>

              {/* ── BOTTOM SPEC STRIP — always visible ───────────── */}
              <div
                className="relative z-10 border-t px-8 md:px-14 lg:px-20 py-5"
                style={{ borderColor: panel.accent + '12' }}
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {specs.map((s) => (
                    <div key={s.label} className="flex flex-col gap-1">
                      <span className="font-mono text-[8px] uppercase tracking-[0.20em] text-titanium/20">
                        {s.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: panel.accent + '70' }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile dots */}
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 lg:hidden z-20">
                {PANELS.map((_, j) => (
                  <div key={j} className="w-1.5 h-1.5 rounded-full"
                    style={{ background: j === i ? panel.accent : panel.accent + '25' }} />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Desktop nav dots */}
      <div className="absolute bottom-10 right-12 z-30 hidden lg:flex flex-col gap-2.5">
        {PANELS.map((panel, i) => (
          <div key={i} className="w-1 h-1 rounded-full" style={{ background: panel.accent + '40' }} />
        ))}
      </div>
    </div>
  )
}
