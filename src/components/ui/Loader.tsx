'use client'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ApexLoaderMark } from '@/components/ui/ApexLogo'

gsap.registerPlugin(useGSAP)

export default function Loader() {
  const containerRef = useRef<HTMLDivElement>(null)
  const markRef      = useRef<HTMLDivElement>(null)
  const progressRef  = useRef<HTMLDivElement>(null)
  const lineRef      = useRef<HTMLDivElement>(null)
  const motoRef      = useRef<HTMLSpanElement>(null)
  const [mounted, setMounted] = useState(false)
  const [hidden,  setHidden]  = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useGSAP(() => {
    if (!mounted) return

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease:     'power3.inOut',
          onComplete: () => setHidden(true),
        })
      },
    })

    tl
      .set(progressRef.current, { width: '0%' })
      /* Monogram draw handled by ApexLoaderMark internally */
      .from(markRef.current, { opacity: 0, scale: 0.88, duration: 0.5, ease: 'power3.out' })
      .from(motoRef.current, { opacity: 0, y: 8, duration: 0.5, ease: 'power2.out' }, '-=0.1')
      .from(lineRef.current, { scaleX: 0, duration: 0.3, ease: 'power2.out' }, '-=0.1')
      .to(progressRef.current, { width: '100%', duration: 1.1, ease: 'power2.inOut' }, '-=0.05')
      .to({}, { duration: 0.2 })

  }, { scope: containerRef, dependencies: [mounted] })

  if (!mounted || hidden) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] bg-obsidian flex flex-col items-center justify-center"
      aria-hidden="true"
    >
      <div ref={markRef} className="mb-5 select-none">
        <ApexLoaderMark />
      </div>

      <span
        ref={motoRef}
        className="font-mono text-titanium/40 tracking-[0.36em] text-[8px] uppercase select-none"
      >
        MOTORSPORT
      </span>

      <div
        ref={lineRef}
        className="mt-8 w-36 h-px bg-apex-border/60 relative overflow-hidden origin-left"
      >
        <div
          ref={progressRef}
          className="absolute left-0 top-0 h-full bg-amber"
          style={{ width: '0%' }}
        />
      </div>
    </div>
  )
}
