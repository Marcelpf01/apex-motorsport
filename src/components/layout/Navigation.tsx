'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/lib/constants'
import { ApexWordmark, ApexMonogram } from '@/components/ui/ApexLogo'

export default function Navigation() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  /* Transparent over hero (white bg) → dark text
     Scrolled → glassmorphism + light text                         */
  const transparent = !scrolled && !menuOpen

  const linkBase = 'font-mono text-label uppercase tracking-[0.16em] transition-colors duration-300 relative group'
  const linkColor = transparent ? 'text-smoke/70 hover:text-ink' : 'text-titanium/55 hover:text-pearl'
  const linkClass = `${linkBase} ${linkColor}`

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-obsidian/88 backdrop-blur-xl border-b border-apex-border/50 shadow-[0_1px_20px_rgba(0,0,0,0.35)]'
          : menuOpen
            ? 'bg-white border-b border-light-rule'
            : 'bg-transparent border-b border-black/[0.06]',
      ].join(' ')}
    >
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 h-[68px] flex items-center justify-between">

        {/* Left nav */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
          {NAV_ITEMS.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
              {/* Active gold underline */}
              <span
                className={[
                  'absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300',
                  isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full',
                ].join(' ')}
              />
            </Link>
          ))}
        </nav>

        {/* Wordmark / Monogram — centre */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 transition-opacity duration-200 hover:opacity-70"
          aria-label="Apex Motorsport — home"
        >
          {/* Full wordmark on desktop, monogram on mobile */}
          <span className="hidden md:block">
            <ApexWordmark dark={transparent} size="md" showMonogram={true} />
          </span>
          <span className="md:hidden">
            <ApexMonogram size={32} theme={transparent ? 'dark' : 'gold'} />
          </span>
        </Link>

        {/* Right nav */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.slice(2).map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
              <span
                className={[
                  'absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300',
                  isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full',
                ].join(' ')}
              />
            </Link>
          ))}

          <Link
            href="/configure"
            className={[
              'px-4 py-2 font-mono text-label uppercase tracking-[0.16em] border transition-all duration-300',
              isActive('/configure') ? 'bg-gold border-gold text-obsidian' :
              transparent
                ? 'border-gold/60 text-gold hover:bg-gold hover:text-white'
                : 'border-amber/50 text-amber hover:bg-amber hover:text-obsidian',
            ].join(' ')}
          >
            Configure
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 ml-auto"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={[
                'block w-5 h-px transition-all duration-300 origin-center',
                transparent && !menuOpen ? 'bg-ink' : 'bg-titanium',
                i === 0 && menuOpen ? 'rotate-45 translate-y-[7px]' : '',
                i === 1 && menuOpen ? 'opacity-0 scale-x-0' : '',
                i === 2 && menuOpen ? '-rotate-45 -translate-y-[7px]' : '',
              ].join(' ')}
            />
          ))}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          'md:hidden overflow-hidden transition-all duration-400',
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <nav className="bg-white border-t border-light-rule px-8 py-4 flex flex-col">
          {[...NAV_ITEMS, { label: 'Configure', href: '/configure' }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                'flex items-center justify-between py-4 border-b border-light-rule/60 font-mono text-label uppercase tracking-[0.16em] transition-colors duration-200 last:border-b-0',
                isActive(item.href) ? 'text-gold' : 'text-smoke hover:text-ink',
              ].join(' ')}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <span className="text-xs opacity-30">→</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
