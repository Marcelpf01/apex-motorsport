'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { SplineScene } from '@/components/ui/splite'
import SectionReveal from '@/components/ui/SectionReveal'

const SCENE = 'https://prod.spline.design/TQrQkBLbFmdQ-G4N/scene.splinecode'

/*
 * Mobile fallback: replace src with a static car image once generated.
 * Recommended: a dramatic dark-studio three-quarter shot of the car.
 * Path: /images/spline-fallback.jpg (generate with ChatGPT prompt below)
 *
 * ChatGPT Prompt:
 * "Porsche 911 GT3 RS, three-quarter front view, dark obsidian studio background,
 *  dramatic single rim-light from top-right, ultra-sharp, 4K automotive photography,
 *  cinematic, no text, 16:9 ratio"
 */
const FALLBACK_SRC = '/images/spline-fallback.jpg'

const VIEWS = [
  { label: 'Exterior View',       active: true  },
  { label: 'Studio Lighting',     active: false },
  { label: 'Performance Preview', active: false },
]

export default function SplineStudio() {
  /* Show Spline only on true pointer/hover devices (not touch/mobile) */
  const [showSpline, setShowSpline] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setShowSpline(mq.matches)
  }, [])

  return (
    <section className="bg-graphite border-t border-apex-border/50 py-20 md:py-28">

      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-12">
        <SectionReveal direction="up">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-8 h-px bg-amber/60" />
            <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
              03 · Interactive Studio
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display text-display-md text-pearl leading-[0.92]">
              Interactive<br />
              <em className="text-champagne italic">Vehicle Studio.</em>
            </h2>
            <p className="font-sans text-titanium/40 text-sm leading-relaxed max-w-xs md:text-right">
              Rotate, inspect, and explore the Apex GT-R in real time.
              Every surface. Every angle.
            </p>
          </div>
        </SectionReveal>
      </div>

      {/* Studio frame */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <SectionReveal direction="up" delay={0.1}>

          {/* View selector tabs */}
          <div className="flex items-center gap-0 border border-apex-border/60 w-fit mb-0">
            {VIEWS.map((v) => (
              <div
                key={v.label}
                className={[
                  'px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] border-r border-apex-border/60 last:border-r-0 cursor-default select-none',
                  v.active ? 'bg-amber/10 text-amber' : 'text-titanium/25',
                ].join(' ')}
              >
                {v.label}
              </div>
            ))}
          </div>

          {/* Main viewer */}
          <div
            className="relative border border-apex-border/60 border-t-0 overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #111111 0%, #0d0d0d 50%, #0a0a0a 100%)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.03)',
            }}
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-amber/20 pointer-events-none z-10" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-amber/20 pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-amber/20 pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-amber/20 pointer-events-none z-10" />

            {/* Gold radial ambient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 60% 50% at 50% 55%, rgba(200,155,90,0.06) 0%, transparent 70%)',
              }}
            />

            {/* Canvas */}
            <div className="h-[380px] md:h-[520px] lg:h-[600px] relative">
              {showSpline ? (
                <SplineScene scene={SCENE} className="w-full h-full" />
              ) : (
                /* Static fallback on mobile / touch devices */
                <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
                  <Image
                    src={FALLBACK_SRC}
                    alt="APEX GT-R — studio view"
                    fill
                    className="object-contain p-8"
                  />
                  {/* Mobile "interactive on desktop" hint */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none">
                    <span className="font-mono text-[9px] text-titanium/25 uppercase tracking-[0.22em]">
                      Interactive 3D available on desktop
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Drag hint — desktop only */}
            {showSpline && (
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-titanium/30">
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1"/>
                  <path d="M8 3v2M8 11v2M3 8h2M11 8h2" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
                <span className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.22em]">
                  Drag to rotate
                </span>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.4) 0%, transparent 100%)' }}
            />
          </div>

          {/* Meta bar */}
          <div className="flex items-center justify-between border border-apex-border/60 border-t-0 px-6 py-3">
            <div className="flex items-center gap-5">
              <span className="font-mono text-[9px] text-titanium/20 uppercase tracking-[0.18em]">
                APEX GT-R · 3D Preview
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-amber/50 animate-pulse" />
                <span className="font-mono text-[9px] text-titanium/20 uppercase tracking-[0.16em]">Live</span>
              </div>
            </div>
            <span className="font-mono text-[9px] text-titanium/15 uppercase tracking-[0.18em]">
              Interactive Studio
            </span>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
