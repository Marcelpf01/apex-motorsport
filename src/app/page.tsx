import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

/* ── 01 · Light hero ───────────────────────────────────────────── */
import Hero from '@/components/sections/Hero'

/* ── 02 · Engineering storytelling (pinned horizontal scroll) ──── */
import EngineeringStory from '@/components/sections/EngineeringStory'

/* ── 03 · Interactive 3D studio ────────────────────────────────── */
import SplineStudio from '@/components/sections/SplineStudio'

/* ── 04–06 · Light product sections ────────────────────────────── */
import VehicleExperience from '@/components/sections/VehicleExperience'
import ColorConfigurator from '@/components/sections/ColorConfigurator'
import SpecComparison from '@/components/sections/SpecComparison'

/* ── 07–10 · Dark cinematic sections ───────────────────────────── */
import PerformanceSection from '@/components/sections/PerformanceSection'
import GallerySection from '@/components/sections/GallerySection'
import InteriorSection from '@/components/sections/InteriorSection'
import BrandStatement from '@/components/sections/BrandStatement'
import HeritageStrip from '@/components/sections/HeritageStrip'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        {/* ── Light showroom ── */}
        <Hero />

        {/* ── Dark engineering story (intentional contrast cut) ── */}
        <EngineeringStory />

        {/* ── Dark 3D interactive studio ── */}
        <SplineStudio />

        {/* ── Light product sections ── */}
        <VehicleExperience />
        <ColorConfigurator />
        <SpecComparison />

        {/* ── Cinematic dark finale ── */}
        <PerformanceSection />
        <GallerySection />
        <InteriorSection />
        <BrandStatement />
        <HeritageStrip />
      </main>
      <Footer />
    </>
  )
}
