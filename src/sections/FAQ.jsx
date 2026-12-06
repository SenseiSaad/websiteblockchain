import { Plus } from 'lucide-react'
import { faq } from '../data/site'

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad border-y border-line bg-surface">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 id="faq-title" className="display-lg mt-3 text-ink">
              {faq.title}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Still deciding? Bring your trickiest call flow. We will tell you honestly
              whether an agent is the right fit.
            </p>
            <a
              href="#consultation"
              className="mt-4 inline-flex min-h-[44px] items-center text-[14px] text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              Book a 20-minute call
            </a>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {faq.items.map((item, index) => (
                <details key={item.q} className="group border-b border-line" open={index === 0}>
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[16px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="measure pb-5 pr-8 text-[15px] leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}