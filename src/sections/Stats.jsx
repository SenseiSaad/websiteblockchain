import { useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { stats, sections } from '../data/profile'
import { useCountUp } from '../hooks/useCountUp'

function Stat({ item, active }) {
  const reduce = useReducedMotion()
  const value = useCountUp(item.value, {
    active,
    duration: reduce ? 0 : 1500,
  })

  return (
    <div role="group" aria-label={`${item.value}${item.suffix} ${item.label}`}>
      <p
        aria-hidden="true"
        className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-[-0.03em] text-ink"
      >
        {value}
        <span className="text-[0.55em] align-super text-muted">{item.suffix}</span>
      </p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        {item.label}
      </p>
    </div>
  )
}

/** Quiet numbers strip — count up once, when the strip enters the viewport. */
export function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} aria-label={sections.stats.label} className="border-y border-line bg-surface">
      <h2 className="sr-only">{sections.stats.label}</h2>
      <div className="shell">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-4 py-9 sm:px-6 md:px-8 md:py-12 ${
                index % 2 === 1 ? 'border-l border-line' : ''
              } md:border-l md:border-line md:first:border-l-0 ${
                index >= 2 ? 'border-t border-line md:border-t-0' : ''
              }`}
            >
              <Stat item={item} active={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}