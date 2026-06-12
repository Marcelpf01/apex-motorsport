'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SectionReveal from '@/components/ui/SectionReveal'

const GALLERY = [
  {
    id:       'exterior-1',
    category: 'Exterior',
    title:    'Three-Quarter Stance',
    span:     'lg:col-span-2 lg:row-span-1',
    src:      '/images/gallery-exterior-1.jpg',
    accent:   '#C89B5A',
  },
  {
    id:       'interior-1',
    category: 'Interior',
    title:    'Cockpit Architecture',
    span:     'lg:col-span-1 lg:row-span-2',
    src:      '/images/gallery-interior-1.jpg',
    accent:   '#C9A87E',
  },
  {
    id:       'exterior-2',
    category: 'Exterior',
    title:    'Rear Quarter Detail',
    span:     'lg:col-span-1 lg:row-span-1',
    src:      '/images/gallery-exterior-2.jpg',
    accent:   '#C89B5A',
  },
  {
    id:       'track-1',
    category: 'Performance',
    title:    'Track Behaviour',
    span:     'lg:col-span-1 lg:row-span-1',
    src:      '/images/performance-track.jpg',
    accent:   '#6B8CAE',
  },
  {
    id:       'exterior-3',
    category: 'Exterior',
    title:    'Studio Portrait',
    span:     'lg:col-span-2 lg:row-span-1',
    src:      '/images/gallery-exterior-3.jpg',
    accent:   '#C89B5A',
  },
] as const

export default function GallerySection() {
  return (
    <section className="bg-obsidian py-24 md:py-32">

      {/* Header */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20 mb-14">
        <SectionReveal direction="up">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-8 h-px bg-amber/60" />
                <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
                  Gallery
                </span>
              </div>
              <h2 className="font-display text-display-md text-pearl leading-[0.92]">
                The Object<br />
                <em className="text-champagne italic">Up Close.</em>
              </h2>
            </div>
            <Link
              href="/model"
              className="hidden md:inline-flex items-center gap-2 font-mono text-label text-titanium/35 uppercase tracking-[0.16em] hover:text-champagne transition-colors duration-200"
            >
              View All
              <span>→</span>
            </Link>
          </div>
        </SectionReveal>
      </div>

      {/* Bento grid */}
      <div className="max-w-screen-2xl mx-auto px-8 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[240px]">
          {GALLERY.map((item, i) => (
            <SectionReveal
              key={item.id}
              direction="up"
              delay={i * 0.06}
              className={item.span}
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative w-full h-full overflow-hidden cursor-pointer"
              >
                {/* Real photo */}
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Subtle noise texture overlay */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.08\'/%3E%3C/svg%3E")',
                  }}
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.12) 55%, transparent 100%)',
                  }}
                />

                {/* Accent tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(ellipse at 50% 80%, ${item.accent}15 0%, transparent 65%)`,
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-6">
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.22em] w-fit px-2.5 py-1 border border-white/10 bg-black/20 backdrop-blur-sm"
                    style={{ color: `${item.accent}cc` }}
                  >
                    {item.category}
                  </span>

                  <div>
                    <h3 className="font-display text-white text-xl md:text-2xl font-light mb-3">
                      {item.title}
                    </h3>
                    <div
                      className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                      style={{ color: item.accent }}
                    >
                      View
                      <span>→</span>
                    </div>
                  </div>
                </div>

                {/* Bottom accent border */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-600 ease-out"
                  style={{ backgroundColor: item.accent }}
                />
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
