import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { useCases } from '../data/site'

export function UseCases() {
  const image = useCases.image

  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="section-pad">
      <div className="shell">
        <SectionHeading
          eyebrow={useCases.eyebrow}
          title={useCases.title}
          intro={useCases.intro}
          id="use-cases-title"
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <figure className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-card border border-line bg-surface lg:aspect-[4/5]">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="photo-warm h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-[12px] text-muted">
              <a
                href={image.creditUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center underline decoration-line-strong underline-offset-2 hover:text-ink"
              >
                {image.credit}
              </a>
              <span>Clearline</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="grid border-t border-line sm:grid-cols-2">
              {useCases.items.map((item) => (
                <li key={item.title} className="border-b border-line py-5 sm:pr-5">
                  <h3 className="text-[16px] font-medium text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>

            <Button href="#consultation" variant="outline" size="sm" className="mt-8">
              Discuss your call flow
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}