import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { PartnerStrip } from './sections/PartnerStrip'
import { Work } from './sections/Work'
import { Features } from './sections/Features'
import { HowItWorks } from './sections/HowItWorks'
import { UseCases } from './sections/UseCases'
import { FAQ } from './sections/FAQ'
import { Consultation } from './sections/Consultation'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-ink focus:px-4 focus:py-3 focus:text-[14px] focus:text-paper"
      >
        Skip to content
      </a>

      <span id="top" aria-hidden="true" className="absolute top-0" />
      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero />
        <PartnerStrip />
        <Work />
        <Features />
        <HowItWorks />
        <UseCases />
        <FAQ />
        <Consultation />
      </main>

      <Footer />
    </>
  )
}