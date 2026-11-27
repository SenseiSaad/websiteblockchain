import { ArrowUpRight, Check, LayoutGrid, Layers, Mic } from 'lucide-react'
import { services } from '../data/services'
import { sections } from '../data/profile'
import { useSpotlight } from '../hooks/useSpotlight'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const icons = { web: LayoutGrid, blockchain: Layers, voice: Mic }

function ServicePanel({ service, delay }) {
  const spotlightRef = useSpotlight()
  const Icon = icons[service.icon] || LayoutGrid

  return (
    <Reveal delay={delay}>
      <article
        ref={spotlightRef}
        style={{ '--spot-x': '50%', '--spot-y': '50%' }}
        className="group relative overflow-hidden rounded-card border border-line bg-surface transition-colors duration-500 hover:border-line-strong"
      >
        {/* Cursor spotlight — tonal only, driven by CSS variables. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--spot-x) var(--spot-y), var(--glow), transparent 68%)',
          }}
        />

        <div className="relative grid gap-8 p-6 md:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {service.index}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span className="grid h-9 w-9 place-items-center rounded-field border border-line bg-bg text-ink">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-none tracking-[-0.025em] text-ink">
              {service.title}
            </h3>
            <p className="measure-tight mt-4 text-sm leading-relaxed text-muted">
              {service.pitch}
            </p>

            <a
              href="#contact"
              className="group/link mt-7 inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium text-ink"
            >
              Start a project
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[13px] leading-relaxed text-muted">{service.body}</p>
            <ul className="mt-6 border-t border-line">
              {service.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 border-b border-line py-3 text-[13px] leading-snug text-ink"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          index={sections.services.index}
          eyebrow={sections.services.eyebrow}
          title={sections.services.title}
          description={sections.services.description}
          id="services-title"
        />

        <div className="mt-12 flex flex-col gap-4 md:mt-16">
          {services.map((service, index) => (
            <ServicePanel key={service.id} service={service} delay={index * 0.05} />
          ))}
        </div>
      </div>
    </section>
  )
}