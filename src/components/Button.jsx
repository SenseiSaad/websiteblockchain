import { ArrowUpRight } from 'lucide-react'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-control border font-medium transition-colors duration-200'

const sizes = {
  md: 'min-h-[48px] px-6 text-[14px]',
  sm: 'min-h-[44px] px-4 text-[14px]',
}

const tones = {
  light: {
    solid: 'border-transparent bg-ink text-paper hover:bg-panel-raised',
    outline: 'border-line bg-transparent text-ink hover:border-line-strong hover:bg-surface',
  },
  dark: {
    solid: 'border-transparent bg-panel-text text-panel hover:bg-white',
    outline: 'border-panel-line bg-transparent text-panel-text hover:bg-panel-raised',
  },
}

export function Button({
  href,
  children,
  variant = 'solid',
  tone = 'light',
  size = 'md',
  withArrow = true,
  className = '',
  ...props
}) {
  const classes = `${base} ${sizes[size]} ${tones[tone][variant]} ${className}`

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