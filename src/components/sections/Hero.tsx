'use client'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import Link from 'next/link'

const SPECS = [
  { value: '2026',  label: 'Model Year'                },
  { value: '2.7s',  label: '0–60 mph'                  },
  { value: '218',   label: 'Top Speed',  unit: 'mph'   },
  { value: '710',   label: 'Power',      unit: 'hp'    },
  { value: '640',   label: 'Torque',     unit: 'lb-ft' },
  { value: '$298k', label: 'Starting Price'             },
]

const CALLOUTS = [
  { stat: '710 HP',  label: 'Twin-Turbo', x: '62%', y: '22%' },
  { stat: '2.7s',    label: '0–60 MPH',   x: '40%', y: '55%' },
  { stat: '218 MPH', label: 'Top Speed',  x: '20%', y: '18%' },
] as const

export default function Hero({ videoSrc }: { videoSrc?: string }) {
  const containerRef = useRef<HTMLElement>(null)
  const numeralRef   = useRef<HTMLDivElement>(null)
  const ghostApexRef = useRef<HTMLDivElement>(null)
  const vehicleRef   = useRef<HTMLDivElement>(null)
  const shadowRef    = useRef<HTMLDivElement>(null)
  const calloutsRef  = useRef<HTMLDivElement>(null)
  const eyebrowRef   = useRef<HTMLDivElement>(null)
  const title1Ref    = useRef<HTMLDivElement>(null)
  const title2Ref    = useRef<HTMLDivElement>(null)
  const descRef      = useRef<HTMLParagraphElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)
  const dividerRef   = useRef<HTMLDivElement>(null)
  const specBarRef   = useRef<HTMLDivElement>(null)
  const labelRef     = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 1.9 })

    tl
      .fromTo(numeralRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }
      )
      .fromTo(ghostApexRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2.0, ease: 'power2.out' },
        '<'
      )
      .fromTo(vehicleRef.current,
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.6, ease: 'power3.out' },
        '-=1.8'
      )
      .fromTo(shadowRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1.2, ease: 'power2.out' },
        '-=1.0'
      )
      .fromTo(calloutsRef.current?.children ?? [],
        { opacity: 0, scale: 0.88, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)', stagger: 0.1 },
        '-=0.5'
      )
      .fromTo(labelRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(eyebrowRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.6'
      )
      .fromTo([title1Ref.current, title2Ref.current],
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out', stagger: 0.12 },
        '-=0.5'
      )
      .fromTo(descRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(dividerRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power2.inOut', transformOrigin: 'left' },
        '-=0.3'
      )
      .fromTo(specBarRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )

    /* Gentle float */
    gsap.to(vehicleRef.current, {
      y: -8, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3.8,
    })

    /* Mouse parallax */
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth  - 0.5)
      const ny = (e.clientY / window.innerHeight - 0.5)
      gsap.to(vehicleRef.current,   { x: nx * 18,  y: ny * 6,  duration: 2.0, ease: 'power1.out' })
      gsap.to(numeralRef.current,   { x: nx * -12, y: ny * -5, duration: 2.4, ease: 'power1.out' })
      gsap.to(ghostApexRef.current, { x: nx * -7,  y: ny * -3, duration: 2.8, ease: 'power1.out' })
      gsap.to(shadowRef.current,    { x: nx * 12,              duration: 2.0, ease: 'power1.out' })
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden flex flex-col"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #FAFAF8 0%, #F6F3EE 55%, #F2EDE5 100%)',
      }}
    >
      {/* Top hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent z-10" />

      {/* Ghost "01" numeral — more visible depth layer */}
      <div
        ref={numeralRef}
        className="absolute left-[1%] top-1/2 -translate-y-[52%] font-display select-none pointer-events-none leading-none"
        style={{
          fontSize: 'clamp(14rem, 28vw, 34rem)',
          color: 'rgba(0,0,0,0.062)',
          fontWeight: 700,
          lineHeight: 0.82,
        }}
        aria-hidden
      >
        01
      </div>

      {/* Ghost stroke "APEX" — editorial depth */}
      <div
        ref={ghostApexRef}
        className="absolute left-[38%] top-1/2 -translate-x-[52%] -translate-y-[46%] font-editorial font-black leading-none select-none pointer-events-none"
        style={{
          fontSize: 'clamp(10rem, 24vw, 30rem)',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(17,17,17,0.045)',
          letterSpacing: '-0.02em',
        }}
        aria-hidden
      >
        APEX
      </div>

      {/* Main content grid */}
      <div className="flex-1 max-w-screen-2xl mx-auto w-full px-6 md:px-10 lg:px-12
                      grid grid-cols-1 lg:grid-cols-[1.4fr_480px] items-center gap-0 pt-16 pb-6">

        {/* ── VEHICLE SIDE ── */}
        <div className="relative flex flex-col items-center justify-center py-8 lg:py-0 order-2 lg:order-1">

          {/* Floating spec callouts */}
          <div ref={calloutsRef} className="absolute inset-0 pointer-events-none">
            {CALLOUTS.map((c) => (
              <div
                key={c.stat}
                className="absolute"
                style={{ left: c.x, top: c.y, transform: 'translate(-50%, -50%)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-4 h-px bg-black/20" />
                  <div className="bg-white/92 backdrop-blur-sm border border-black/[0.08] px-3 py-2.5 shadow-sm">
                    <div className="font-display text-black font-light leading-none mb-1"
                      style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}>
                      {c.stat}
                    </div>
                    <div className="font-mono text-black/35 text-[9px] uppercase tracking-[0.18em]">
                      {c.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vehicle — scaled up, bleeds toward edges */}
          <div
            ref={vehicleRef}
            className="relative w-[115%] -ml-[7%] -mt-8"
            style={{ willChange: 'transform' }}
          >
            {videoSrc ? (
              <video
                src={videoSrc}
                autoPlay muted loop playsInline
                className="w-full h-auto object-contain"
                style={{ filter: 'drop-shadow(0 40px 72px rgba(0,0,0,0.14))' }}
              />
            ) : (
              <Image
                src="/images/hero-car.png"
                alt="APEX GT-R 2026 — Champagne Gold side profile"
                width={1400}
                height={800}
                priority
                quality={95}
                className="w-full h-auto object-contain"
                style={{ filter: 'drop-shadow(0 40px 72px rgba(0,0,0,0.14))' }}
              />
            )}

            {/* Ground shadow */}
            <div
              ref={shadowRef}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] pointer-events-none"
              style={{
                height: '22px',
                background: 'radial-gradient(ellipse, rgba(0,0,0,0.15) 0%, transparent 72%)',
                filter: 'blur(6px)',
                willChange: 'transform',
              }}
            />
          </div>

          {/* Colour label */}
          <div ref={labelRef} className="flex items-center gap-2.5 mt-4 opacity-0">
            <div
              className="w-4 h-4 rounded-full border border-black/10 shrink-0"
              style={{ background: 'radial-gradient(circle at 35% 35%, #e9bb4e, #b8892a)' }}
            />
            <span className="font-mono text-[10px] text-black/40 uppercase tracking-[0.22em]">
              Champagne Gold
            </span>
          </div>
        </div>

        {/* ── TEXT PANEL ── */}
        <div className="flex flex-col justify-center order-1 lg:order-2 py-12 lg:py-0 lg:pl-8">

          {/* Eyebrow */}
          <div ref={eyebrowRef} className="flex items-center gap-4 mb-7 opacity-0">
            <div className="w-8 h-px bg-[#C89B5A]/70" />
            <span className="font-mono text-[11px] text-black/35 uppercase tracking-[0.22em]">
              The Apex GT-R · 2026
            </span>
          </div>

          {/* Title — statement scale */}
          <div
            ref={title1Ref}
            className="font-display text-black leading-[0.86] opacity-0"
            style={{ fontSize: 'clamp(6.5rem, 11vw, 12rem)' }}
          >
            APEX
          </div>
          <div
            ref={title2Ref}
            className="font-display italic leading-[0.86] mb-7 opacity-0"
            style={{ fontSize: 'clamp(6.5rem, 11vw, 12rem)', color: '#C89B5A' }}
          >
            GT-R.
          </div>

          {/* Divider */}
          <div
            ref={dividerRef}
            className="h-px bg-black/[0.09] mb-7 origin-left"
            style={{ transform: 'scaleX(0)' }}
          />

          {/* Tagline */}
          <p className="font-sans text-black/65 text-xl font-light mb-4 leading-snug tracking-tight">
            A New Standard of Performance
          </p>

          {/* Description */}
          <p ref={descRef} className="font-sans text-black/42 leading-loose max-w-[400px] mb-9 opacity-0"
            style={{ fontSize: '15px' }}>
            A hand-assembled grand tourer engineered for precision, restraint, and extraordinary speed. One of forty-seven produced each year.
          </p>

          {/* Production counter */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C89B5A]/70 shrink-0" />
            <span className="font-mono text-[10px] text-black/30 uppercase tracking-[0.20em]">
              47 units produced annually
            </span>
          </div>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 opacity-0">
            <Link
              href="/configure"
              className="flex items-center justify-center gap-2.5 px-8 py-4 bg-black text-white font-mono text-[10px] uppercase tracking-[0.20em] transition-all duration-200 hover:bg-[#C89B5A] hover:gap-4"
            >
              Configure Vehicle
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="#specs"
              className="flex items-center justify-center gap-2.5 px-8 py-4 border border-black/[0.13] text-black/50 font-mono text-[10px] uppercase tracking-[0.20em] transition-all duration-200 hover:border-[#C89B5A]/50 hover:text-[#C89B5A]"
            >
              Explore Specs
            </Link>
          </div>
        </div>
      </div>

      {/* ── SPEC BAR ── */}
      <div
        ref={specBarRef}
        className="border-t border-black/[0.07] opacity-0"
        id="specs"
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-3 md:grid-cols-6">
          {SPECS.map((s, i) => (
            <div
              key={s.label}
              className={[
                'px-6 py-7 flex flex-col gap-2',
                i < SPECS.length - 1 ? 'border-r border-black/[0.06]' : '',
              ].join(' ')}
            >
              <div className="flex items-baseline gap-2">
                <span
                  className="font-display text-black font-light leading-none"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
                >
                  {s.value}
                </span>
                {s.unit && (
                  <span className="font-mono text-black/30 text-[11px] uppercase tracking-[0.14em]">
                    {s.unit}
                  </span>
                )}
              </div>
              <span className="font-mono text-black/30 text-[11px] uppercase tracking-[0.16em]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
