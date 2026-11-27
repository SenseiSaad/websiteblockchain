import { categories } from '../data/projects'

/** Plain text filters with a hairline active state. */
export function FilterTabs({ active, onChange }) {
  return (
    <div
      role="group"
      aria-label="Filter projects by discipline"
      className="flex flex-wrap items-center gap-x-6 gap-y-1"
    >
      {categories.map((category) => {
        const isActive = active === category.id
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
            className={`relative inline-flex min-h-[44px] items-center text-[14px] transition-colors duration-200 ${
              isActive
                ? 'text-ink after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-ink'
                : 'text-muted hover:text-ink'
            }`}
          >
            {category.label}
          </button>
        )
      })}
    </div>
  )
}