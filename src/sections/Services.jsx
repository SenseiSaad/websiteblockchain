import { services } from '../data/services'
import { sections } from '../data/profile'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          title={sections.services.title}
          description={sections.services.description}
          id="services-title"
        />

        <div className="mt-12 border-t border-line">
          {services.map((service) => (
            <article
              key={service.id}
              className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-5">
                <h3 className="font-display text-[2rem] leading-tight tracking-[-0.02em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">
                  {service.pitch}
                </p>
              </div>

              <div className="md:col-span-7">
                <p className="text-[14px] leading-relaxed text-muted">{service.body}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-[14px] leading-relaxed text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-px w-3 shrink-0 bg-line-strong"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}