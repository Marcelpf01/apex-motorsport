'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import SectionReveal from '@/components/ui/SectionReveal'

const FEATURES = [
  {
    index:       '01',
    subtitle:    'Interior',
    title:       'Crafted Cockpit',
    description: 'Full aniline leather, hand-stitched by a single artisan. Open-pore walnut. Titanium shift paddles machined from solid billet.',
    href:        '/model#interior',
    accent:      '#C89B5A',
    src:         '/images/gallery-interior-1.jpg',
    overlay:     'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.10) 100%)',
  },
  {
    index:       '02',
    subtitle:    'Performance',
    title:       'Track DNA',
    description: 'Sub-three-second acceleration. Active rear-axle steering. Carbon ceramic brakes that shed speed without drama.',
    href:        '/model#performance',
    accent:      '#6B8CAE',
    src:         '/images/performance-track.jpg',
    overlay:     'linear-gradient(to top, rgba(4,8,18,0.88) 0%, rgba(8,16,32,0.35) 55%, rgba(4,8,18,0.12) 100%)',
  },
  {
    index:       '03',
    subtitle:    'Craftsmanship',
    title:       'Atelier Standard',
    description: 'Twelve months of assembly. Forty-seven cars per year. Every join, every surface, examined by the hands that built it.',
    href:        '/model#craftsmanship',
    accent:      '#C9A87E',
    src:         '/images/gallery-interior-3.jpg',
    overlay:     'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.10) 100%)',
  },
  {
    index:       '04',
    subtitle:    'Aerodynamics',
    title:       'Form Follows Force',
    description: '380 kg of downforce at 150 mph. Every surface dictated by computation, validated in the tunnel, refined on track.',
    href:        '/model#aero',
    accent:      '#BFC2C5',
    src:         '/images/gallery-exterior-2.jpg',
    overlay:     'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.08) 100%)',
  },
] as const

export default function VehicleExperience() {
  return (
    <section className="bg-cream">

      {/* Section header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pt-20 md:pt-28 pb-14">
        <SectionReveal direction="up">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-6 h-px bg-gold/80" />
                <span className="font-mono text-label text-mist uppercase tracking-[0.22em]">
                  Vehicle Experience
                </span>
              </div>
              <h2 className="font-display text-display-md text-ink leading-[0.92]">
                Engineering<br />
                <em className="text-gold italic">Without Compromise.</em>
              </h2>
            </div>

            <Link
              href="/model"
              className="hidden md:inline-flex items-center gap-2.5 font-mono text-label text-mist uppercase tracking-[0.16em] hover:text-gold transition-colors duration-200 pb-1 border-b border-light-rule hover:border-gold/40"
            >
              Full Specification
              <span aria-hidden>→</span>
            </Link>
          </div>
        </SectionReveal>
      </div>

      {/* Cards grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pb-20 md:pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feat, i) => (
            <SectionReveal key={feat.index} direction="up" delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative overflow-hidden aspect-[3/4] cursor-pointer"
              >
                <Link href={feat.href} className="block w-full h-full">

                  {/* Photo */}
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <Image
                      src={feat.src}
                      alt={feat.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: feat.overlay }}
                  />

                  {/* Accent hover tint */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(ellipse at 50% 80%, ${feat.accent}18 0%, transparent 70%)`,
                    }}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6">

                    {/* Top — index + subtitle */}
                    <div className="flex items-start justify-between">
                      <span
                        className="font-mono text-[9px] uppercase tracking-[0.22em] transition-colors duration-300"
                        style={{ color: `${feat.accent}aa` }}
                      >
                        {feat.index}
                      </span>
                      <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.18em]">
                        {feat.subtitle}
                      </span>
                    </div>

                    {/* Bottom — title + description */}
                    <div>
                      <h3 className="font-display text-white text-2xl font-light leading-tight mb-3">
                        {feat.title}
                      </h3>
                      <p className="font-sans text-white/50 text-[13px] leading-relaxed mb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 max-h-0 group-hover:max-h-20 overflow-hidden">
                        {feat.description}
                      </p>
                      <div
                        className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300 opacity-0 group-hover:opacity-100"
                        style={{ color: feat.accent }}
                      >
                        Explore
                        <span>→</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom accent line — slides in on hover */}
                  <div
                    className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 ease-out"
                    style={{ backgroundColor: feat.accent }}
                  />
                </Link>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden mt-10 text-center">
          <Link
            href="/model"
            className="inline-flex items-center gap-2.5 font-mono text-label text-smoke uppercase tracking-[0.16em] border-b border-light-rule pb-1"
          >
            Full Specification →
          </Link>
        </div>
      </div>
    </section>
  )
}
