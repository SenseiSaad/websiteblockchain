import { ThemeProvider } from './components/ThemeProvider'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { ToolList } from './components/ToolList'
import { Work } from './sections/Work'
import { Services } from './sections/Services'
import { VoiceShowcase } from './sections/VoiceShowcase'
import { Process } from './sections/Process'
import { Stats } from './sections/Stats'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <ThemeProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-field focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>

      <span id="top" aria-hidden="true" className="absolute top-0" />
      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero />
        <ToolList />
        <Work />
        <Services />
        <VoiceShowcase />
        <Process />
        <Stats />
        <About />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  )
}