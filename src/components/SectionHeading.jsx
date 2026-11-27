/**
 * Consistent section header: a display headline and an optional description.
 */
export function SectionHeading({ title, description, id, action }) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
      <h2 id={id} className="text-section text-ink">
        {title}
      </h2>

      {(description || action) && (
        <div className="md:max-w-md md:pb-1">
          {description && (
            <p className="text-[15px] leading-relaxed text-muted">{description}</p>
          )}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  )
}