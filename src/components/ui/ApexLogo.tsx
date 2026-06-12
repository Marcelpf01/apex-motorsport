'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/* ─────────────────────────────────────────────────────────────────────────
 * APEX MOTORSPORT — SVG Logo System
 *
 * Exports:
 *   ApexMonogram   — diamond "A" icon only
 *   ApexWordmark   — icon + APEX MOTORSPORT text lockup (replaces old version)
 *   ApexLoaderMark — animated draw-on version used in Loader
 * ───────────────────────────────────────────────────────────────────────── */

type Theme = 'gold' | 'light' | 'dark'

const THEME_COLORS: Record<Theme, { primary: string; secondary: string; mono: string }> = {
  gold:  { primary: '#C89B5A', secondary: '#C89B5A55', mono: '#C89B5A80' },
  light: { primary: '#F5F2ED', secondary: '#F5F2ED55', mono: '#F5F2ED80' },
  dark:  { primary: '#111111', secondary: '#11111155', mono: '#11111180' },
}

/* ── Geometric Diamond "A" Monogram ─────────────────────────────────────── */
interface MonogramProps {
  size?: number
  theme?: Theme
  className?: string
}

export function ApexMonogram({ size = 48, theme = 'gold', className }: MonogramProps) {
  const { primary, secondary } = THEME_COLORS[theme]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Apex Motorsport monogram"
      className={className}
    >
      {/* Outer diamond frame */}
      <polygon
        points="24,1 47,24 24,47 1,24"
        stroke={primary}
        strokeWidth="1"
        fill="none"
      />
      {/* Inner diamond hairline */}
      <polygon
        points="24,9 39,24 24,39 9,24"
        stroke={primary}
        strokeWidth="0.5"
        strokeOpacity="0.35"
        fill="none"
      />
      {/* Horizontal micro-rule at centre */}
      <line x1="17" y1="24" x2="31" y2="24" stroke={secondary} strokeWidth="0.4" />
      {/* "A" letterform — precision geometric */}
      {/* Left leg: apex → bottom-left */}
      <line x1="24" y1="12" x2="15" y2="37" stroke={primary} strokeWidth="1.3" strokeLinecap="round" />
      {/* Right leg: apex → bottom-right */}
      <line x1="24" y1="12" x2="33" y2="37" stroke={primary} strokeWidth="1.3" strokeLinecap="round" />
      {/* Crossbar */}
      <line x1="18.8" y1="28" x2="29.2" y2="28" stroke={primary} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/* ── Full Wordmark Lockup ────────────────────────────────────────────────── */
interface WordmarkProps {
  dark?: boolean          // dark=true → dark ink text (over white bg)
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showMonogram?: boolean  // include the diamond icon
}

const WORDMARK_SIZES = {
  sm: { icon: 22, apex: '13px', moto: '6px', apexLS: '0.28em', motoLS: '0.32em', gap: '8px' },
  md: { icon: 28, apex: '17px', moto: '7px', apexLS: '0.30em', motoLS: '0.34em', gap: '10px' },
  lg: { icon: 36, apex: '22px', moto: '9px', apexLS: '0.32em', motoLS: '0.36em', gap: '12px' },
}

export function ApexWordmark({
  dark = false,
  size = 'md',
  className,
  showMonogram = true,
}: WordmarkProps) {
  const theme: Theme = dark ? 'dark' : 'light'
  const { primary, mono } = THEME_COLORS[theme]
  const s = WORDMARK_SIZES[size]

  return (
    <div
      className={`flex items-center select-none ${className ?? ''}`}
      style={{ gap: s.gap }}
      aria-label="Apex Motorsport"
    >
      {showMonogram && <ApexMonogram size={s.icon} theme={theme} />}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: s.apex,
            fontWeight: 300,
            letterSpacing: s.apexLS,
            color: primary,
            lineHeight: 1,
          }}
        >
          APEX
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: s.moto,
            letterSpacing: s.motoLS,
            color: mono,
            lineHeight: 1,
            textTransform: 'uppercase',
          }}
        >
          MOTORSPORT
        </span>
      </div>
    </div>
  )
}

/* ── Animated Loader Monogram (draw-on via GSAP stroke) ─────────────────── */
export function ApexLoaderMark() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = svgRef.current.querySelectorAll('[data-draw]')

    paths.forEach((path) => {
      const el = path as SVGGeometryElement
      const len = el.getTotalLength ? el.getTotalLength() : 200
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
    })

    const tl = gsap.timeline()

    // Diamond outer frame draws first
    tl.to('[data-draw="outer"]', {
      strokeDashoffset: 0,
      duration: 0.7,
      ease: 'power2.inOut',
    })
    // Inner hairline
    .to('[data-draw="inner"]', {
      strokeDashoffset: 0,
      duration: 0.45,
      ease: 'power2.out',
    }, '-=0.25')
    // A left leg
    .to('[data-draw="a-left"]', {
      strokeDashoffset: 0,
      duration: 0.35,
      ease: 'power2.out',
    }, '-=0.15')
    // A right leg
    .to('[data-draw="a-right"]', {
      strokeDashoffset: 0,
      duration: 0.35,
      ease: 'power2.out',
    }, '-=0.35')
    // Crossbar
    .to('[data-draw="a-cross"]', {
      strokeDashoffset: 0,
      duration: 0.25,
      ease: 'power2.out',
    }, '-=0.1')
  }, [])

  return (
    <svg
      ref={svgRef}
      width="72"
      height="72"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon data-draw="outer" points="24,1 47,24 24,47 1,24" stroke="#C89B5A" strokeWidth="1" fill="none" />
      <polygon data-draw="inner" points="24,9 39,24 24,39 9,24" stroke="#C89B5A" strokeWidth="0.5" strokeOpacity="0.4" fill="none" />
      <line  data-draw="a-left"  x1="24" y1="12" x2="15" y2="37" stroke="#C89B5A" strokeWidth="1.3" strokeLinecap="round" />
      <line  data-draw="a-right" x1="24" y1="12" x2="33" y2="37" stroke="#C89B5A" strokeWidth="1.3" strokeLinecap="round" />
      <line  data-draw="a-cross" x1="18.8" y1="28" x2="29.2" y2="28" stroke="#C89B5A" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
