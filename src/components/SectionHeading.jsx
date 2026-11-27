import { Reveal } from './Reveal'

/**
 * Consistent section header: mono eyebrow with index, display headline,
 * and an optional right-aligned description.
 */
export function SectionHeading({ index, eyebrow, title, description, id, action }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <Reveal className="max-w-2xl">
        <p className="eyebrow">
          {index ? `${index} — ` : ''}
          {eyebrow}
        </p>
        <h2 id={id} className="text-section mt-4 text-ink">
          {title}
        </h2>
      </Reveal>

      {(description || action) && (
        <Reveal delay={0.1} className="md:max-w-sm md:pb-1.5 lg:max-w-md">
          {description && <p className="measure text-sm leading-relaxed text-muted md:text-[15px]">{description}</p>}
          {action && <div className="mt-5">{action}</div>}
        </Reveal>
      )}
    </div>
  )
}