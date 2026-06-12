import type { Metadata } from 'next'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Heritage',
  description: 'The story behind Apex Motorsport — our founding philosophy, engineering values, and atelier.',
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-obsidian">
        <div className="flex items-center justify-center min-h-screen px-8 text-center">
          <div>
            <p className="font-mono text-label text-titanium/30 uppercase tracking-[0.22em] mb-6">
              Phase 2
            </p>
            <h1 className="font-display text-display-md text-pearl mb-6 leading-[0.92]">
              Heritage
            </h1>
            <p className="text-titanium/50 text-subheading max-w-md mx-auto leading-relaxed">
              The story of Apex Motorsport. Coming soon.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
