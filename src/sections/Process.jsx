import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { process } from '../data/services'
import { sections } from '../data/profile'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const EASE = [0.22, 1, 0.36, 1]
const CONNECTORS = process.length - 1

/** One step plus the connector that draws toward the next dot. */
function Step({ item, index, progress }) {
  const reduce = useReducedMotion()
  const start = index / CONNECTORS
  const end = (index + 1) / CONNECTORS
  const scaleY = useTransform(progress, [start, end], [0, 1], { clamp: true })
  const isLast = index === process.length - 1

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.65, delay: index * 0.04, ease: EASE }}
      className={`relative pl-9 md:pl-14 ${isLast ? 'pb-0' : 'pb-11 md:pb-14'}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full border border-line-strong bg-bg"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ink" />
      </span>

      {!isLast && (
        <>
          <span
            aria-hidden="true"
            className="absolute left-[6px] top-[14px] h-[calc(100%-8px)] w-px bg-line"
          />
          <motion.span
            aria-hidden="true"
            style={reduce ? { scaleY: 1 } : { scaleY }}
            className="absolute left-[6px] top-[14px] h-[calc(100%-8px)] w-px origin-top bg-ink"
          />
        </>
      )}

      <div className="grid gap-5 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {item.step}
            </span>
            <h3 className="font-display text-[1.8rem] leading-none tracking-[-0.02em] text-ink md:text-[2.1rem]">
              {item.title}
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-muted">
              {item.timing}
            </span>
          </div>
          <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted">
            {item.description}
          </p>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <div className="rounded-field border border-line bg-surface px-4 py-3">
            <p className="eyebrow">Deliverable</p>
            <p className="mt-1.5 text-[13px] text-ink">{item.deliverable}</p>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

export function Process() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.8', 'end 0.7'],
  })

  return (
    <section id="process" aria-labelledby="process-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          index={sections.process.index}
          eyebrow={sections.process.eyebrow}
          title={sections.process.title}
          description={sections.process.description}
          id="process-title"
        />

        <Reveal delay={0.05}>
          <ol ref={listRef} className="relative mt-12 max-w-4xl md:mt-16">
            {process.map((item, index) => (
              <Step
                key={item.step}
                item={item}
                index={index}
                progress={scrollYProgress}
              />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}