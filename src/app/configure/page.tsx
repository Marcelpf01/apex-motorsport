import type { Metadata } from 'next'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import ConfiguratorClient from './ConfiguratorClient'

export const metadata: Metadata = {
  title: 'Configure Your GT-R',
  description: 'Personalise your APEX GT-R. Choose exterior paint, wheel architecture, and interior programme.',
}

export default function ConfigurePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-obsidian">
        <ConfiguratorClient />
      </main>
      <Footer />
    </>
  )
}
