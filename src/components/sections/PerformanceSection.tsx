'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SectionReveal from '@/components/ui/SectionReveal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const METRICS = [
  { label: '0–60 MPH',      value: 2.8,   display: '2.8s',    bar: 96, unit: 's'   },
  { label: 'Top Speed',     value: 211,   display: '211',     bar: 88, unit: ' mph' },
  { label: 'Max Power',     value: 720,   display: '720',     bar: 91, unit: ' bhp' },
  { label: 'Max Torque',    value: 870,   display: '870',     bar: 85, unit: ' nm'  },
  { label: 'Lateral G',     value: 1.42,  display: '1.42',    bar: 93, unit: 'g'   },
] as const

export default function PerformanceSection() {
  const sectionRef   = useRef<HTMLElement>(null)
  const bigNumRef    = useRef<HTMLSpanElement>(null)
  const barRefs      = useRef<(HTMLDivElement | null)[]>([])
  const countRefs    = useRef<(HTMLSpanElement | null)[]>([])

  useGSAP(() => {
    /* Animate big number (720) counting up */
    const bigObj = { val: 0 }
    gsap.to(bigObj, {
      val:      720,
      duration: 2.0,
      ease:     'power2.out',
      scrollTrigger: { trigger: bigNumRef.current, start: 'top 80%', once: true },
      onUpdate() {
        if (bigNumRef.current) bigNumRef.current.textContent = Math.round(bigObj.val).toString()
      },
    })

    /* Animate each metric bar and inline counter */
    METRICS.forEach((m, i) => {
      const bar   = barRefs.current[i]
      const count = countRefs.current[i]
      if (!bar || !count) return

      const isDecimal = String(m.value).includes('.')

      /* Wipe bar from 0 → target% */
      gsap.from(bar, {
        width:    '0%',
        duration: 1.4,
        delay:    i * 0.08,
        ease:     'power3.out',
        scrollTrigger: { trigger: bar, start: 'top 85%', once: true },
      })

      /* Count up number */
      const obj = { val: 0 }
      gsap.to(obj, {
        val:      m.value,
        duration: 1.6,
        delay:    i * 0.08,
        ease:     'power2.out',
        scrollTrigger: { trigger: bar, start: 'top 85%', once: true },
        onUpdate() {
          if (count) {
            count.textContent = isDecimal
              ? obj.val.toFixed(2)
              : Math.round(obj.val).toString()
          }
        },
      })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative bg-obsidian overflow-hidden">

      {/* ── HERO NUMBER ──────────────────────────────────────────── */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pt-24 md:pt-36 pb-16 md:pb-24">
        <SectionReveal direction="none">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-8 h-px bg-amber/60" />
            <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
              Performance Data
            </span>
          </div>
        </SectionReveal>

        {/* The number */}
        <div className="relative mb-4 select-none">
          <div className="flex items-end gap-5 leading-none">
            <span
              ref={bigNumRef}
              className="font-display text-pearl font-light"
              style={{
                fontSize:      'clamp(6rem, 16vw, 18rem)',
                lineHeight:    0.85,
                letterSpacing: '-0.03em',
              }}
            >
              0
            </span>
            <div className="flex flex-col pb-4 md:pb-8">
              <span
                className="font-display text-amber font-light italic"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)', lineHeight: 1 }}
              >
                BHP
              </span>
            </div>
          </div>

          {/* Decorative horizontal rule */}
          <div className="mt-6 h-px w-full bg-gradient-to-r from-amber/30 via-apex-border/40 to-transparent" />
        </div>

        <p className="font-mono text-titanium/35 text-label uppercase tracking-[0.22em] mb-16 md:mb-24">
          4.0L Twin-Turbo Flat-Six · Hand-Assembled · Mayfair Atelier
        </p>

        {/* ── METRICS BARS ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-8 max-w-3xl">
          {METRICS.map((metric, i) => (
            <SectionReveal key={metric.label} direction="left" delay={i * 0.07}>
              <div className="group">
                {/* Row header */}
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-mono text-label text-titanium/35 uppercase tracking-[0.2em]">
                    {metric.label}
                  </span>
                  <div className="font-display text-pearl font-light" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.4rem)', letterSpacing: '-0.02em' }}>
                    <span ref={(el) => { countRefs.current[i] = el }}>0</span>
                    <span className="text-amber text-base font-sans font-light ml-0.5">{metric.unit}</span>
                  </div>
                </div>

                {/* Track */}
                <div className="relative h-px bg-apex-border/70 overflow-visible">
                  {/* Fill */}
                  <div
                    ref={(el) => { barRefs.current[i] = el }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber/80 to-amber/40 transition-colors duration-300 group-hover:from-amber group-hover:to-amber/60"
                    style={{ width: `${metric.bar}%` }}
                  />
                  {/* Dot at end */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber"
                    style={{ left: `${metric.bar}%`, transform: 'translate(-50%, -50%)' }}
                  />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* ── QUICK STATS STRIP ─────────────────────────────────────── */}
      <div className="border-t border-apex-border/50">
        <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-apex-border/40">
            {[
              { label: 'Engine Displacement', value: '3,996 cc'    },
              { label: 'Compression Ratio',   value: '10.0 : 1'    },
              { label: 'Rev Limit',           value: '8,200 rpm'   },
              { label: 'Specific Output',     value: '180 bhp/L'   },
            ].map((s) => (
              <div key={s.label} className="md:px-8 first:pl-0 last:pr-0">
                <p className="font-display text-pearl text-2xl font-light mb-1.5">{s.value}</p>
                <p className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.18em]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative numeral */}
      <div
        className="absolute right-[-2%] top-1/2 -translate-y-1/2 font-display font-light text-white/[0.018] pointer-events-none select-none leading-none"
        style={{ fontSize: 'clamp(16rem,28vw,36rem)', letterSpacing: '-0.04em' }}
        aria-hidden
      >
        02
      </div>
    </section>
  )
}
