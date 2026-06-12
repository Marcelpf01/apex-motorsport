import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        /* ── Dark palette (interior pages, dark sections) ── */
        obsidian:    '#090909',
        graphite:    '#171717',
        titanium:    '#BFC2C5',
        champagne:   '#C9A87E',
        pearl:       '#F5F2ED',
        amber:       '#D8A15B',
        'apex-border': '#2A2A2A',

        /* ── Light palette (hero, vehicle experience) ── */
        ink:         '#111111',
        smoke:       '#444444',
        mist:        '#888888',
        cream:       '#F6F5F3',
        'warm-white': '#FAFAF8',
        gold:        '#C89B5A',
        'light-rule': '#E8E5E0',
      },
      fontFamily: {
        display:   ['var(--font-display)', 'Georgia', 'serif'],
        editorial: ['var(--font-editorial)', 'Georgia', 'serif'],
        sans:      ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono:      ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display':    ['clamp(4rem,8.5vw,9.5rem)', { lineHeight: '0.90', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(2.5rem,5vw,5.5rem)', { lineHeight: '0.94', letterSpacing: '-0.02em' }],
        'heading':    ['clamp(1.5rem,3vw,2.5rem)',  { lineHeight: '1.1',  letterSpacing: '-0.01em' }],
        'subheading': ['clamp(1rem,1.8vw,1.35rem)', { lineHeight: '1.5',  letterSpacing: '-0.005em' }],
        'label':      ['0.6875rem',                 { lineHeight: '1',    letterSpacing: '0.16em' }],
        'micro':      ['0.625rem',                  { lineHeight: '1',    letterSpacing: '0.20em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      animation: {
        'spotlight':    'spotlight 2s ease .75s 1 forwards',
        'scroll-line':  'scrollLine 2.2s ease-in-out infinite',
        'streak-pulse': 'streakPulse 6s ease-in-out infinite',
        'fog-drift-1':  'fogDrift1 22s ease-in-out infinite',
        'fog-drift-2':  'fogDrift2 28s ease-in-out infinite',
        'glow-pulse':   'glowPulse 5s ease-in-out infinite',
        'fade-in':      'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        scrollLine: {
          '0%':   { transform: 'scaleY(0)',  transformOrigin: 'top' },
          '48%':  { transform: 'scaleY(1)',  transformOrigin: 'top' },
          '52%':  { transform: 'scaleY(1)',  transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)',  transformOrigin: 'bottom' },
        },
        streakPulse: {
          '0%, 100%': { opacity: '0.07' },
          '50%':      { opacity: '0.22' },
        },
        fogDrift1: {
          '0%, 100%': { transform: 'translate(0px,    0px)   scale(1)'    },
          '33%':      { transform: 'translate(-22px,  12px)  scale(1.04)' },
          '66%':      { transform: 'translate(16px,  -9px)   scale(0.97)' },
        },
        fogDrift2: {
          '0%, 100%': { transform: 'translate(0px,    0px)   scale(1)'    },
          '40%':      { transform: 'translate(20px,  -14px)  scale(1.03)' },
          '70%':      { transform: 'translate(-12px,  9px)   scale(0.96)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.28', transform: 'scale(1)'    },
          '50%':      { opacity: '0.18', transform: 'scale(1.08)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        spotlight: {
          '0%':   { opacity: '0', transform: 'translate(-72%, -62%) skewX(-10deg)' },
          '100%': { opacity: '1', transform: 'translate(-50%, -40%) skewX(-10deg)' },
        },
      },
      transitionTimingFunction: {
        'apex':     'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'apex-in':  'cubic-bezier(0.0,  0.0, 0.2,  1)',
        'apex-out': 'cubic-bezier(0.4,  0.0, 1.0,  1)',
      },
      screens: {
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
}

export default config
