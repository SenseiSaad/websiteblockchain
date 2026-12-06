export function SectionHeading({ eyebrow, title, intro, action, tone = 'light', id }) {
  const dark = tone === 'dark'

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="max-w-2xl">
        <p className={`eyebrow ${dark ? 'text-panel-muted' : 'text-muted'}`}>{eyebrow}</p>
        <h2
          id={id}
          className={`display-lg mt-3 ${dark ? 'text-panel-text' : 'text-ink'}`}
        >
          {title}
        </h2>
      </div>
      {(intro || action) && (
        <div className="md:max-w-md md:pb-1">
          {intro && (
            <p
              className={`measure text-[15px] leading-relaxed ${
                dark ? 'text-panel-muted' : 'text-muted'
              }`}
            >
              {intro}
            </p>
          )}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  )
}