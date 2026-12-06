import { useRef, useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { demos } from '../data/demos'
import { workSection } from '../data/site'
import { AudioPlayer } from '../components/AudioPlayer'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export function Work() {
  const [activeId, setActiveId] = useState(demos[0].id)
  const playerRef = useRef(null)
  const active = demos.find((demo) => demo.id === activeId) || demos[0]

  const selectDemo = (id) => {
    setActiveId(id)
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      playerRef.current?.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'center',
      })
    })
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="on-panel section-pad bg-panel text-panel-text"
    >
      <div className="shell">
        <SectionHeading
          tone="dark"
          eyebrow={workSection.eyebrow}
          title={workSection.title}
          intro={workSection.intro}
          id="work-title"
          action={
            <Button href="#consultation" variant="outline" tone="dark" size="sm">
              Book a consultation
            </Button>
          }
        />

        <div ref={playerRef} className="mt-10 scroll-mt-24 md:mt-12">
          <p className="sr-only" aria-live="polite">
            Loaded {active.title}
          </p>
          <div className="rounded-card border border-panel-line bg-panel-raised p-5 md:p-8">
            <div className="grid gap-9 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <AudioPlayer key={active.id} demo={active} />
              </div>

              <aside className="border-t border-panel-line pt-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="eyebrow">What happens</p>
                <ol className="mt-4">
                  {active.highlights.map((item, index) => (
                    <li
                      key={item}
                      className="flex gap-4 border-b border-panel-line py-4 last:border-b-0"
                    >
                      <span className="pt-0.5 font-mono text-[12px] text-signal-bright">
                        0{index + 1}
                      </span>
                      <p className="text-[15px] leading-relaxed text-panel-text">{item}</p>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 text-[13px] leading-relaxed text-panel-muted">
                  Every flow is tailored. These samples show the shape of a call, not a
                  fixed script.
                </p>

                <a
                  href="#consultation"
                  className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-[14px] text-panel-text underline decoration-panel-line underline-offset-4 transition-colors hover:decoration-signal-bright"
                >
                  Map a call for your business
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </aside>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4 border-b border-panel-line pb-3">
            <h3 id="voices-title" className="text-[15px] text-panel-text">
              {workSection.gridTitle}
            </h3>
            <p className="font-mono text-[12px] text-panel-muted">{demos.length} voices</p>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {demos.map((demo, index) => {
              const isActive = demo.id === activeId
              return (
                <button
                  key={demo.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectDemo(demo.id)}
                  className={`flex h-full flex-col rounded-card border p-5 text-left transition-colors duration-200 ${
                    isActive
                      ? 'border-signal-bright bg-panel-raised'
                      : 'border-panel-line bg-panel-raised hover:border-panel-text'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="font-mono text-[12px] text-panel-muted">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-[11px] text-signal-bright">
                      {demo.direction}
                    </span>
                    <span className="ml-auto font-mono text-[11px] tabular-nums text-panel-muted">
                      {formatDuration(demo.duration)}
                    </span>
                  </div>

                  <p className="mt-4 text-[12px] text-panel-muted">{demo.industry}</p>
                  <p className="mt-1 font-display text-[1.6rem] leading-tight tracking-[-0.01em] text-panel-text">
                    {demo.title}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-panel-muted">
                    {demo.description}
                  </p>

                  <div aria-hidden="true" className="mt-4 flex h-9 items-center gap-[2px]">
                    {demo.peaks.slice(0, 32).map((peak, barIndex) => (
                      <span
                        key={barIndex}
                        className={`min-w-[2px] flex-1 rounded-full ${
                          isActive ? 'bg-signal-bright' : 'bg-panel-line'
                        }`}
                        style={{ height: `${18 + peak * 82}%` }}
                      />
                    ))}
                  </div>

                  <div className="mt-auto flex w-full items-center justify-between gap-4 border-t border-panel-line pt-3 text-[13px]">
                    <span className={isActive ? 'text-signal-bright' : 'text-panel-text'}>
                      {isActive ? 'Selected' : 'Load this call'}
                    </span>
                    <Play className="h-4 w-4 text-panel-muted" aria-hidden="true" />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-6 text-[13px] text-panel-muted">
          Headphones recommended. Every sample is a complete recorded call.
        </p>
      </div>
    </section>
  )
}