import { Button } from '../components/Button'
import { CallConsole } from '../components/CallConsole'
import { hero } from '../data/site'

export function Hero() {
  return (
    <section className="pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">{hero.eyebrow}</p>

            <h1 aria-label={hero.headline.join(' ')} className="display-xl mt-5 text-ink">
              {hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-[34rem] text-[16px] leading-relaxed text-muted md:text-[17px]">
              {hero.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#work">{hero.primaryCta}</Button>
              <Button href="#consultation" variant="outline" withArrow={false}>
                {hero.secondaryCta}
              </Button>
            </div>

            <p className="mt-6 text-[14px] leading-relaxed text-muted">{hero.note}</p>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <CallConsole />
          </div>
        </div>
      </div>
    </section>
  )
}
