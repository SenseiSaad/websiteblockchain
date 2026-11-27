import { ArrowUpRight } from 'lucide-react'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-field border font-medium transition-colors duration-200'

const sizes = {
  md: 'min-h-[48px] px-6 text-[14px]',
  sm: 'min-h-[44px] px-5 text-[13px]',
}

const variants = {
  primary:
    'border-transparent bg-ink text-bg hover:border-line-strong hover:bg-elevated hover:text-ink',
  ghost:
    'border-line bg-transparent text-ink hover:border-line-strong hover:bg-surface',
}

const disabled = 'disabled:cursor-not-allowed disabled:opacity-60'

/** Shared action. Renders an anchor when `href` is present. */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  withArrow = true,
  className = '',
  ...props
}) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${disabled} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}