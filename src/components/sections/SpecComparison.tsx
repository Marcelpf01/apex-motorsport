'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionReveal from '@/components/ui/SectionReveal'

const TIERS = [
  {
    id:        'gt',
    name:      'GT-R',
    label:     'Grand Tourer',
    price:     '£380,000',
    priceNote: 'Base price',
    featured:  false,
    specs: [
      { key: 'Engine',        val: '4.0L Twin-Turbo'   },
      { key: 'Output',        val: '720 BHP'            },
      { key: '0–60 MPH',      val: '2.8 sec'           },
      { key: 'Top Speed',     val: '211 mph'            },
      { key: 'Wheels',        val: '20″ Apex Sport'     },
      { key: 'Leather',       val: 'Grand Tourer aniline' },
      { key: 'Trim',          val: 'Piano black'        },
      { key: 'Colours',       val: '8 standard'         },
      { key: 'Production',    val: '35 / year'          },
      { key: 'Assembly',      val: '12 months'          },
    ],
  },
  {
    id:        'sport',
    name:      'GT-R Sport',
    label:     'Sport Edition',
    price:     '£420,000',
    priceNote: 'Sport package',
    featured:  true,
    specs: [
      { key: 'Engine',        val: '4.0L Twin-Turbo'   },
      { key: 'Output',        val: '740 BHP'            },
      { key: '0–60 MPH',      val: '2.6 sec'           },
      { key: 'Top Speed',     val: '218 mph'            },
      { key: 'Wheels',        val: '21″ Apex Aero'     },
      { key: 'Leather',       val: 'Apex Sport Alcantara' },
      { key: 'Trim',          val: 'Carbon fibre'       },
      { key: 'Colours',       val: '14 extended'        },
      { key: 'Production',    val: '8 / year'           },
      { key: 'Assembly',      val: '14 months'          },
    ],
  },
  {
    id:        'atelier',
    name:      'Atelier',
    label:     'Bespoke Commission',
    price:     'POA',
    priceNote: 'By appointment',
    featured:  false,
    specs: [
      { key: 'Engine',        val: '4.0L Twin-Turbo'   },
      { key: 'Output',        val: '720 BHP'            },
      { key: '0–60 MPH',      val: '2.8 sec'           },
      { key: 'Top Speed',     val: '211 mph'            },
      { key: 'Wheels',        val: '21″ Bespoke Mg'    },
      { key: 'Leather',       val: 'Full MSO bespoke'   },
      { key: 'Trim',          val: 'Client-specified'   },
      { key: 'Colours',       val: 'Unlimited bespoke'  },
      { key: 'Production',    val: '4 / year'           },
      { key: 'Assembly',      val: '18 months'          },
    ],
  },
] as const

export default function SpecComparison() {
  const [active, setActive] = useState(0)

  return (
    <section className="bg-cream border-t border-light-rule">

      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pt-20 md:pt-28 pb-14">
        <SectionReveal direction="up">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-6 h-px bg-gold/80" />
            <span className="font-mono text-label text-mist uppercase tracking-[0.22em]">
              Specification
            </span>
          </div>
          <h2 className="font-display text-display-md text-ink leading-[0.92]">
            Choose Your<br />
            <em className="text-gold italic">Programme.</em>
          </h2>
        </SectionReveal>
      </div>

      {/* Desktop — three-column table */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 pb-20 md:pb-28">

        {/* ── DESKTOP TABLE ───────────────────────────────────── */}
        <SectionReveal direction="up" className="hidden lg:block">
          <div className="grid grid-cols-3 gap-0 border-t border-light-rule">
            {TIERS.map((tier) => (
              <div
                key={tier.id}
                className={[
                  'relative flex flex-col',
                  tier.featured
                    ? 'border-x border-gold/30 bg-white shadow-[0_0_40px_rgba(200,155,90,0.08)]'
                    : '',
                ].join(' ')}
              >
                {/* Featured badge */}
                {tier.featured && (
                  <div className="absolute -top-px left-0 right-0 h-0.5 bg-gold" />
                )}

                {/* Tier header */}
                <div className={`px-8 py-8 border-b border-light-rule ${tier.featured ? '' : 'opacity-75'}`}>
                  {tier.featured && (
                    <span className="inline-block font-mono text-[9px] text-gold uppercase tracking-[0.2em] border border-gold/40 px-2.5 py-1 mb-4">
                      Most Popular
                    </span>
                  )}
                  <p className="font-mono text-[9px] text-mist uppercase tracking-[0.18em] mb-2">{tier.label}</p>
                  <h3 className="font-display text-ink text-3xl font-light mb-5">{tier.name}</h3>
                  <div className="mb-1">
                    <span className="font-display text-ink text-4xl font-light tracking-tight">{tier.price}</span>
                  </div>
                  <p className="font-mono text-[9px] text-mist uppercase tracking-[0.16em]">{tier.priceNote}</p>
                </div>

                {/* Spec rows */}
                <div className={`flex-1 px-8 py-6 flex flex-col gap-0 ${tier.featured ? '' : 'opacity-65'}`}>
                  {tier.specs.map((spec) => (
                    <div key={spec.key} className="flex items-start justify-between py-3 border-b border-light-rule/70 last:border-b-0 gap-4">
                      <span className="font-mono text-[9px] text-mist uppercase tracking-[0.14em] shrink-0">{spec.key}</span>
                      <span className="font-sans text-ink text-[13px] text-right leading-snug">{spec.val}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className={`px-8 pb-8 ${tier.featured ? '' : 'opacity-75'}`}>
                  <Link
                    href={tier.id === 'atelier' ? '/contact' : '/configure'}
                    className={[
                      'flex items-center justify-center gap-2.5 w-full px-6 py-3.5 font-mono text-label uppercase tracking-[0.14em] transition-all duration-200',
                      tier.featured
                        ? 'bg-ink text-white hover:bg-gold'
                        : 'border border-light-rule text-smoke hover:border-gold/50 hover:text-gold',
                    ].join(' ')}
                  >
                    {tier.id === 'atelier' ? 'Enquire' : 'Configure'}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* ── MOBILE — tabbed ──────────────────────────────────── */}
        <div className="lg:hidden">
          {/* Tab buttons */}
          <div className="flex border-b border-light-rule mb-8">
            {TIERS.map((tier, i) => (
              <button
                key={tier.id}
                onClick={() => setActive(i)}
                className={[
                  'flex-1 py-4 font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 border-b-2 -mb-px',
                  i === active
                    ? 'border-gold text-gold'
                    : 'border-transparent text-mist hover:text-smoke',
                ].join(' ')}
              >
                {tier.name}
              </button>
            ))}
          </div>

          {/* Active tier */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {(() => {
              const tier = TIERS[active]
              return (
                <>
                  <div className="mb-8">
                    <p className="font-mono text-[9px] text-mist uppercase tracking-[0.18em] mb-2">{tier.label}</p>
                    <span className="font-display text-ink text-5xl font-light">{tier.price}</span>
                    <p className="font-mono text-[9px] text-mist uppercase tracking-[0.16em] mt-1">{tier.priceNote}</p>
                  </div>

                  <div className="flex flex-col gap-0 mb-8">
                    {tier.specs.map((spec) => (
                      <div key={spec.key} className="flex items-start justify-between py-4 border-b border-light-rule gap-4">
                        <span className="font-mono text-[9px] text-mist uppercase tracking-[0.14em]">{spec.key}</span>
                        <span className="font-sans text-ink text-[13px] text-right">{spec.val}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={tier.id === 'atelier' ? '/contact' : '/configure'}
                    className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-ink text-white font-mono text-label uppercase tracking-[0.14em] hover:bg-gold transition-all duration-200"
                  >
                    {tier.id === 'atelier' ? 'Enquire' : 'Configure'} →
                  </Link>
                </>
              )
            })()}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
