'use client'
import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SectionReveal from '@/components/ui/SectionReveal'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const CALLOUTS = [
  { label: 'Engine',    value: '4.0L Twin-Turbo',  pos: 'top-[18%] right-[12%]', dir: 'right' },
  { label: 'Output',    value: '720 BHP',           pos: 'top-[42%] left-[8%]',   dir: 'left'  },
  { label: '0–60 MPH',  value: '2.8 Seconds',       pos: 'bottom-[28%] right-[8%]', dir: 'right' },
  { label: 'Assembly',  value: 'Mayfair Atelier',   pos: 'bottom-[14%] left-[14%]', dir: 'left'  },
] as const

export default function ModelPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef   = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    /* Parallax — image moves up slightly on scroll */
    gsap.to(imageRef.current, {
      yPercent: -8,
      ease:     'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start:   'top bottom',
        end:     'bottom top',
        scrub:   1.5,
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative bg-obsidian py-24 md:py-36 overflow-hidden">

      {/* Section label */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-16">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-8 h-px bg-amber/60" />
            <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
              The Machine
            </span>
          </div>
          <Link
            href="/model"
            className="hidden md:flex items-center gap-2 font-mono text-label text-titanium/40 uppercase tracking-[0.16em] hover:text-champagne transition-colors duration-200"
          >
            Full Specifications
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <SectionReveal direction="left">
            <h2 className="font-display text-display-md text-pearl mb-7 leading-[0.93]">
              The APEX<br />
              <em className="text-champagne italic">GT-R.</em>
            </h2>

            <p className="text-titanium/60 text-subheading leading-relaxed mb-10 max-w-md">
              Born from an obsessive pursuit of dynamic perfection. The GT-R
              synthesises Porsche-grade engineering precision with the
              handcrafted soul of a British grand tourer — and the electric
              architecture of tomorrow.
            </p>

            {/* Spec table */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-12">
              {[
                { label: 'Engine',       value: '4.0L TT Flat-Six' },
                { label: 'Max Power',    value: '720 BHP'           },
                { label: 'Max Torque',   value: '870 Nm'            },
                { label: '0–60 MPH',     value: '2.8 sec'           },
                { label: 'Top Speed',    value: '211 MPH'           },
                { label: 'Kerb Weight',  value: '1,380 kg'          },
              ].map((spec) => (
                <div key={spec.label} className="border-t border-apex-border/60 pt-4">
                  <p className="font-mono text-[9px] text-titanium/30 uppercase tracking-[0.2em] mb-1.5">
                    {spec.label}
                  </p>
                  <p className="font-display text-pearl text-xl font-light tracking-tight">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/model"
              className="inline-flex items-center gap-2.5 font-mono text-label text-amber uppercase tracking-[0.16em] hover:gap-4 transition-all duration-200"
            >
              Explore Full Specifications
              <span aria-hidden>→</span>
            </Link>
          </SectionReveal>

          {/* Right — image with callouts */}
          <SectionReveal direction="right" delay={0.1}>
            <div className="relative aspect-[4/3]" ref={imageRef}>
              {/* Main image */}
              <div
                className="relative w-full h-full rounded-sm overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #171717 0%, #0d0d0d 100%)',
                }}
              >
                <Image
                  src="/images/hero-car.png"
                  alt="APEX GT-R three-quarter view"
                  fill
                  quality={85}
                  className="object-contain object-center scale-90"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Inner vignette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'radial-gradient(ellipse 85% 75% at 50% 55%, transparent 35%, rgba(9,9,9,0.5) 70%, rgba(9,9,9,0.85) 100%)',
                  }}
                />
              </div>

              {/* Callout labels */}
              {CALLOUTS.map((c) => (
                <div key={c.label} className={`absolute ${c.pos} hidden lg:flex items-center gap-2.5`}>
                  {c.dir === 'left' && (
                    <>
                      <div className="w-8 h-px bg-amber/50" />
                      <div className="w-1.5 h-1.5 rounded-full bg-amber/70 -ml-1" />
                    </>
                  )}
                  <div className={`flex flex-col ${c.dir === 'right' ? 'items-end' : 'items-start'}`}>
                    <span className="font-mono text-[9px] text-titanium/40 uppercase tracking-[0.2em]">
                      {c.label}
                    </span>
                    <span className="font-display text-pearl text-base font-light">
                      {c.value}
                    </span>
                  </div>
                  {c.dir === 'right' && (
                    <>
                      <div className="w-1.5 h-1.5 rounded-full bg-amber/70 -mr-1" />
                      <div className="w-8 h-px bg-amber/50" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Decorative number */}
      <div
        className="absolute left-0 bottom-0 font-display text-[clamp(8rem,18vw,20rem)] font-light text-white/[0.022] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        02
      </div>
    </section>
  )
}
