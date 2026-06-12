'use client'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

interface SectionRevealProps {
  children:   React.ReactNode
  direction?: Direction
  delay?:     number
  duration?:  number
  distance?:  number
  className?: string
  once?:      boolean
  start?:     string
}

const offsetMap: Record<Direction, { x: number; y: number }> = {
  up:    { x: 0,  y: 40  },
  down:  { x: 0,  y: -40 },
  left:  { x: 40, y: 0   },
  right: { x: -40, y: 0  },
  none:  { x: 0,  y: 0   },
}

export default function SectionReveal({
  children,
  direction = 'up',
  delay     = 0,
  duration  = 0.9,
  className = '',
  once      = true,
  start     = 'top 88%',
}: SectionRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const offset = offsetMap[direction]

    gsap.from(wrapRef.current, {
      opacity: 0,
      x:       offset.x,
      y:       offset.y,
      duration,
      delay,
      ease:    'power3.out',
      scrollTrigger: {
        trigger: wrapRef.current,
        start,
        once,
      },
    })
  }, { scope: wrapRef })

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  )
}
