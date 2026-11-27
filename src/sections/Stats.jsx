import { stats, sections } from '../data/profile'

/** Quiet, static numbers. */
export function Stats() {
  return (
    <section aria-label={sections.stats.label} className="border-y border-line bg-surface">
      <h2 className="sr-only">{sections.stats.label}</h2>
      <div className="shell">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-4 py-8 sm:px-6 md:px-8 md:py-10 ${
                index % 2 === 1 ? 'border-l border-line' : ''
              } md:border-l md:border-line md:first:border-l-0 ${
                index >= 2 ? 'border-t border-line md:border-t-0' : ''
              }`}
            >
              <p className="font-display text-[clamp(2.4rem,4.2vw,3.4rem)] leading-none tabular-nums text-ink">
                {item.value}
                {item.suffix}
              </p>
              <p className="mt-2 text-[13px] text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}