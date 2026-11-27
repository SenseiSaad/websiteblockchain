import { techStack } from '../data/profile'

/** Static tools strip. No marquee, no loop. */
export function ToolList() {
  return (
    <section aria-labelledby="tools-title" className="border-y border-line">
      <div className="shell flex flex-col gap-3 py-5 md:flex-row md:items-baseline md:gap-10">
        <h2 id="tools-title" className="shrink-0 text-[13px] text-muted">
          Tools I use
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {techStack.map((tool, index) => (
            <li key={tool} className="flex items-center gap-5 text-[13px] text-ink">
              {tool}
              {index < techStack.length - 1 && (
                <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-line-strong" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}