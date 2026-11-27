import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'
import { Button } from '../components/Button'

const EASE = [0.22, 1, 0.36, 1]

/** Words are animated individually, one line at a time. */
function Headline() {
  const reduce = useReducedMotion()
  let wordIndex = 0

  return (
    <h1 id="hero-title" className="text-hero mt-8 text-ink md:mt-10">
      {profile.headline.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.map((word, wordInLine) => {
            const delay = 0.25 + wordIndex * 0.07
            wordIndex += 1
            return (
              <motion.span
                key={`${lineIndex}-${wordInLine}`}
                className={`inline-block ${word.italic ? 'italic' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay, ease: EASE }}
              >
                {word.text}
                {wordInLine < line.length - 1 ||
                lineIndex < profile.headline.length - 1
                  ? '\u00A0'
                  : ''}
              </motion.span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

export function Hero() {
  const sectionRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-[116px] md:pb-24 md:pt-[164px]"
    >
      {/* Faint grid that drifts a little as the page scrolls. */}
      <motion.div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
        style={reduce ? undefined : { y: gridY, opacity: gridOpacity }}
      />

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-9">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="flex flex-wrap items-center gap-x-4 gap-y-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted">
                <span className="status-dot relative h-1.5 w-1.5 rounded-full bg-ink text-ink" />
                {profile.availability}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted">
                {profile.kicker}
              </span>
            </motion.div>

            <Headline />

            <div className="mt-10 flex max-w-2xl flex-col gap-8 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
                className="measure-tight text-[15px] leading-relaxed text-muted md:text-base"
              >
                {profile.intro}
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.02, ease: EASE }}
                className="flex shrink-0 flex-wrap items-center gap-3"
              >
                <Button href="#work">View work</Button>
                <Button href="#contact" variant="ghost" withArrow={false}>
                  Contact
                </Button>
              </motion.div>
            </div>
          </div>

          <motion.aside
            aria-label="Practice details"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
            className="self-end border-t border-line pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <dl className="space-y-5">
              <div>
                <dt className="eyebrow">Practice</dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-ink">
                  {profile.practiceLine}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-ink">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Next opening</dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-ink">
                  {profile.availabilityNote}
                </dd>
              </div>
            </dl>

            <a
              href="#work"
              className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.13em] text-muted transition-colors hover:text-ink"
            >
              Scroll
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}