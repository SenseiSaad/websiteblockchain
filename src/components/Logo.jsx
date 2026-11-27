import { profile } from '../data/profile'

/** The eight-point mark used in the favicon, navbar and footer. */
export function Mark({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
    </svg>
  )
}

export function Logo({ onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex min-h-[44px] items-center gap-2 text-ink"
      aria-label={`${profile.name} — home`}
    >
      <Mark className="h-4 w-4" />
      <span className="text-[14px] font-medium tracking-[-0.01em]">
        {profile.name}
      </span>
    </a>
  )
}