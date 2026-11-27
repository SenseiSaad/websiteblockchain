import { process } from '../data/services'
import { sections } from '../data/profile'
import { SectionHeading } from '../components/SectionHeading'

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          title={sections.process.title}
          description={sections.process.description}
          id="process-title"
        />

        <ol className="mt-12 max-w-2xl border-l border-line pl-8">
          {process.map((item) => (
            <li key={item.step} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[4px] top-2 h-2 w-2 rounded-full bg-ink"
              />
              <p className="font-mono text-[12px] text-muted">
                Step {item.step} · {item.timing}
              </p>
              <h3 className="mt-2 font-display text-[1.75rem] leading-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
                {item.description}
              </p>
              <p className="mt-3 text-[13px] text-ink">
                Deliverable: {item.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}