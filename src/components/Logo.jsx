import { site } from '../data/site'

export function WaveMark({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 9v6M12 5v14M18 8v8" />
    </svg>
  )
}

export function Logo({ tone = 'dark', onClick }) {
  const mark =
    tone === 'dark'
      ? 'bg-ink text-paper'
      : 'bg-panel-text text-panel'

  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${site.brand} — home`}
      className="flex min-h-[44px] items-center gap-2.5"
    >
      <span className={`grid h-8 w-8 place-items-center rounded-[9px] ${mark}`}>
        <WaveMark className="h-4 w-4" />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.02em]">
        {site.brand}
      </span>
    </a>
  )
}