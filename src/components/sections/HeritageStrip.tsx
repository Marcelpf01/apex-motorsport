'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { HERITAGE_STATS } from '@/lib/constants'
import SectionReveal from '@/components/ui/SectionReveal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function HeritageStrip() {
  const sectionRef = useRef<HTMLElement>(null)
  const countRefs  = useRef<(HTMLSpanElement | null)[]>([])

  useGSAP(() => {
    HERITAGE_STATS.forEach((stat, i) => {
      const el = countRefs.current[i]
      if (!el) return

      const obj = { val: 0 }
      gsap.to(obj, {
        val:      stat.value,
        duration: 2.2,
        ease:     'power2.out',
        scrollTrigger: {
          trigger: el,
          start:   'top 88%',
          once:    true,
        },
        onUpdate() {
          el.textContent = Math.round(obj.val).toString()
        },
      })
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative bg-obsidian border-t border-apex-border/50 py-24 md:py-32 overflow-hidden">

      {/* Section label */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-16">
        <div className="flex items-center gap-5">
          <div className="w-8 h-px bg-amber/60" />
          <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
            Our Standard
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-apex-border/40">
          {HERITAGE_STATS.map((stat, i) => (
            <SectionReveal
              key={stat.label}
              direction="up"
              delay={i * 0.08}
              className="md:px-10 first:pl-0 last:pr-0 flex flex-col gap-3"
            >
              {/* Number */}
              <div className="font-display text-[clamp(3.5rem,6vw,6rem)] text-pearl font-light leading-none tracking-tight">
                <span ref={(el) => { countRefs.current[i] = el }}>0</span>
                <span className="text-amber">{stat.suffix}</span>
              </div>

              {/* Label */}
              <p className="font-mono text-titanium/40 text-label uppercase tracking-[0.18em] leading-snug max-w-[160px]">
                {stat.label}
              </p>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Editorial line */}
      <SectionReveal
        direction="up"
        delay={0.4}
        className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mt-20 md:mt-28"
      >
        <blockquote className="border-l-2 border-amber/40 pl-7">
          <p className="font-display text-display-md text-pearl/70 italic leading-[0.94] max-w-3xl">
            &ldquo;We build fewer cars than any of our competitors.
            That is not a limitation.
            That is the point.&rdquo;
          </p>
          <footer className="mt-6">
            <p className="font-mono text-titanium/35 text-label uppercase tracking-[0.2em]">
              — Founder, Apex Motorsport
            </p>
          </footer>
        </blockquote>
      </SectionReveal>

      {/* Decorative rule */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mt-20">
        <div className="h-px bg-gradient-to-r from-amber/20 via-apex-border/30 to-transparent" />
      </div>
    </section>
  )
}
