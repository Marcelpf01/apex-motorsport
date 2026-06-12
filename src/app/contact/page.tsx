import type { Metadata } from 'next'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import ContactForm from '@/components/sections/ContactForm'
import { LOCATIONS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Commission Enquiry',
  description: 'Begin your APEX GT-R commission. Contact one of our three global ateliers.',
}

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-obsidian pt-[68px]">
        <div className="max-w-screen-xl mx-auto px-8 md:px-14 lg:px-20 py-24 md:py-36">

          {/* Header */}
          <div className="mb-20">
            <div className="flex items-center gap-5 mb-10">
              <div className="w-8 h-px bg-amber/60" />
              <span className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em]">
                Commission Enquiry
              </span>
            </div>
            <h1 className="font-display text-display-md text-pearl leading-[0.92] max-w-2xl">
              Begin Your<br />
              <em className="text-champagne italic">Commission.</em>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Form (client component — handles onSubmit) */}
            <ContactForm />

            {/* Atelier locations */}
            <div>
              <p className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em] mb-10">
                Our Ateliers
              </p>

              <div className="flex flex-col divide-y divide-apex-border/40">
                {LOCATIONS.map((loc) => (
                  <div key={loc.city} className="py-8 first:pt-0">
                    <p className="font-display text-pearl text-2xl font-light mb-2">
                      {loc.city}
                    </p>
                    <p className="font-mono text-titanium/40 text-label">
                      {loc.address}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-apex-border/40">
                <p className="font-mono text-label text-titanium/30 uppercase tracking-[0.18em] mb-3">
                  Press &amp; Media
                </p>
                <p className="text-titanium/45 text-sm leading-relaxed">
                  For press enquiries, media assets, and photography requests
                  please write to{' '}
                  <span className="text-champagne">press@apexmotorsport.com</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
