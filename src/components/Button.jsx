import { ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-field font-medium transition-[color,background-color,box-shadow] duration-300'

const sizes = {
  md: 'min-h-[48px] px-6 text-sm',
  sm: 'min-h-[44px] px-5 text-[13px]',
}

const variants = {
  primary: 'bg-ink text-bg hover:ring-1 hover:ring-line-strong hover:ring-offset-2 hover:ring-offset-bg',
  ghost: 'border border-line text-ink hover:border-line-strong hover:bg-surface',
}

const disabled = 'disabled:cursor-not-allowed disabled:opacity-60'

/**
 * Shared action. Renders an anchor when `href` is present, otherwise a button.
 * The magnetic pull is pointer-only and respects reduced motion inside the hook.
 */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  withArrow = true,
  magnetic = true,
  className = '',
  ...props
}) {
  const ref = useMagnetic(5)
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${disabled} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a ref={magnetic ? ref : undefined} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button ref={magnetic ? ref : undefined} className={classes} {...props}>
      {content}
    </button>
  )
}