'use client'
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const WORDS = [
  { text: 'Not', italic: false },
  { text: 'faster',  italic: true  },
  { text: 'by',  italic: false },
  { text: 'chance.', italic: false },
  { text: 'Faster', italic: true },
  { text: 'by', italic: false },
  { text: 'design.', italic: false },
]

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordsRef   = useRef<(HTMLSpanElement | null)[]>([])

  useGSAP(() => {
    gsap.from(wordsRef.current.filter(Boolean), {
      opacity:  0.08,
      y:        18,
      duration: 0.9,
      stagger:  0.08,
      ease:     'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start:   'top 72%',
        end:     'bottom 40%',
        once:    true,
      },
    })
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="relative bg-obsidian py-28 md:py-36 lg:py-44 overflow-hidden" style={{ backgroundImage: 'linear-gradient(to bottom, #0f0e0c 0%, #090909 8%)' }}>

      {/* Horizontal rule */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-16 md:mb-20">
        <div className="flex items-center gap-5">
          <div className="w-8 h-px bg-amber/60" />
          <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
            Engineering Philosophy
          </span>
        </div>
      </div>

      {/* Statement */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <p
          className="font-display text-display-md text-pearl leading-[0.92] tracking-tight text-balance"
          aria-label="Not faster by chance. Faster by design."
        >
          {WORDS.map((word, i) => (
            <span key={i} className="inline-block mr-[0.22em]">
              <span
                ref={(el) => { wordsRef.current[i] = el }}
                className={[
                  'inline-block',
                  word.italic ? 'italic text-champagne' : 'text-pearl',
                ].join(' ')}
              >
                {word.text}
              </span>
            </span>
          ))}
        </p>
      </div>

      {/* Decorative number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[clamp(8rem,20vw,22rem)] font-light text-white/[0.025] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        01
      </div>
    </section>
  )
}
