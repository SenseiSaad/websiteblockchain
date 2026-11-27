import { techStack } from '../data/profile'
import { Mark } from '../components/Logo'

function Track({ ariaHidden = false }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-9 pr-9"
      aria-hidden={ariaHidden || undefined}
    >
      {techStack.map((name) => (
        <li key={name} className="flex shrink-0 items-center gap-9">
          <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.13em] text-muted">
            {name}
          </span>
          <Mark className="h-2 w-2 text-line-strong" />
        </li>
      ))}
    </ul>
  )
}

/**
 * Infinite strip. Two identical tracks translate by -50% for a seamless loop;
 * hover or keyboard focus pauses it, and reduced motion turns it off entirely.
 */
export function TechMarquee() {
  return (
    <section aria-label="Technology stack" className="border-y border-line">
      <h2 className="sr-only">Technology stack</h2>
      <div className="marquee marquee-mask overflow-hidden py-5">
        <div className="marquee-track">
          <Track />
          <Track ariaHidden />
        </div>
      </div>
    </section>
  )
}