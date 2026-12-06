import { ArrowRightLeft, Calendar, FileText, Phone } from 'lucide-react'
import { features } from '../data/site'
import { SectionHeading } from '../components/SectionHeading'

const icons = {
  phone: Phone,
  calendar: Calendar,
  route: ArrowRightLeft,
  file: FileText,
}

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          intro={features.intro}
          id="features-title"
        />

        <div className="mt-12 grid gap-x-12 lg:grid-cols-2">
          {features.items.map((item) => {
            const Icon = icons[item.icon]
            return (
              <article
                key={item.title}
                className="flex gap-4 border-t border-line py-7 md:gap-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-line bg-surface text-ink">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[18px] font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}