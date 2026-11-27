import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { Button } from '../components/Button'
import { Preview } from '../components/ProjectPreview'

export function Hero() {
  const recent = projects[0]

  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-[132px] md:pb-28 md:pt-[180px]">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-[13px] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
              {profile.availability}
            </p>

            <h1 id="hero-title" className="text-hero mt-7 text-ink">
              {profile.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="measure mt-7 text-[16px] leading-relaxed text-muted md:text-[17px]">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#work">View work</Button>
              <Button href="#contact" variant="ghost" withArrow={false}>
                Contact
              </Button>
            </div>

            <p className="mt-6 text-[13px] text-muted">
              Based in {profile.location}, working with teams worldwide.
            </p>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <p className="mb-3 text-[12px] text-muted">Recent work</p>
            <div className="overflow-hidden rounded-card border border-line bg-surface">
              <div className="aspect-[4/3] border-b border-line bg-elevated">
                <Preview variant={recent.preview} />
              </div>
              <div className="flex items-end justify-between gap-4 p-4">
                <div>
                  <p className="text-[13px] text-ink">{recent.title}</p>
                  <p className="mt-1 font-mono text-[12px] text-muted">{recent.result}</p>
                </div>
                <span className="font-mono text-[12px] text-muted">{recent.year}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}