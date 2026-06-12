'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  const dotRef   = useRef<HTMLDivElement>(null)
  const ringRef  = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    /* Only activate on true pointer devices */
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return
    setActive(true)

    const moveCursor = (e: MouseEvent) => {
      gsap.to(dotRef.current, {
        x:        e.clientX,
        y:        e.clientY,
        duration: 0.08,
        ease:     'power2.out',
      })
      gsap.to(ringRef.current, {
        x:        e.clientX,
        y:        e.clientY,
        duration: 0.32,
        ease:     'power2.out',
      })
    }

    const onEnterHover = () => {
      gsap.to(ringRef.current, {
        scale:    2.0,
        opacity:  0.4,
        duration: 0.25,
        ease:     'power2.out',
      })
      gsap.to(dotRef.current, {
        scale:    0,
        duration: 0.2,
      })
    }

    const onLeaveHover = () => {
      gsap.to(ringRef.current, {
        scale:    1,
        opacity:  1,
        duration: 0.25,
        ease:     'power2.out',
      })
      gsap.to(dotRef.current, {
        scale:    1,
        duration: 0.2,
      })
    }

    const onMouseDown = () =>
      gsap.to(ringRef.current, { scale: 0.8, duration: 0.12 })
    const onMouseUp = () =>
      gsap.to(ringRef.current, { scale: 1,   duration: 0.18 })

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup',   onMouseUp)

    const attachHover = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', onEnterHover)
        el.addEventListener('mouseleave', onLeaveHover)
      })
    }

    attachHover()

    /* Re-attach on DOM mutations (for dynamically added elements) */
    const observer = new MutationObserver(attachHover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup',   onMouseUp)
      observer.disconnect()
    }
  }, [])

  if (!active) return null

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[300] w-1.5 h-1.5 rounded-full bg-amber"
        style={{ transform: 'translate(-50%, -50%)', willChange: 'transform' }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[300] w-9 h-9 rounded-full border border-titanium/35"
        style={{ transform: 'translate(-50%, -50%)', willChange: 'transform' }}
      />
    </>
  )
}
