import { howItWorks } from '../data/site'
import { SectionHeading } from '../components/SectionHeading'

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="section-pad border-y border-line bg-surface"
    >
      <div className="shell">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          intro={howItWorks.intro}
          id="how-title"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {howItWorks.steps.map((step) => (
            <div key={step.number} className="relative border-t border-line pt-6">
              <span
                aria-hidden="true"
                className="absolute -top-1 left-0 h-2 w-2 rounded-full bg-signal"
              />
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[12px] text-muted">{step.number}</span>
                <span className="font-mono text-[12px] text-muted">{step.timing}</span>
              </div>
              <h3 className="mt-4 font-display text-[2rem] leading-tight tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[14px] text-muted">{howItWorks.note}</p>
      </div>
    </section>
  )
}