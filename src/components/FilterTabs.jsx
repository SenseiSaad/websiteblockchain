import { motion, useReducedMotion } from 'framer-motion'
import { categories } from '../data/projects'

/** Segmented filter with a sliding active pill. */
export function FilterTabs({ active, onChange }) {
  const reduce = useReducedMotion()

  return (
    <div
      role="group"
      aria-label="Filter projects by discipline"
      className="inline-flex flex-wrap gap-0.5 rounded-field border border-line bg-surface p-1"
    >
      {categories.map((category) => {
        const isActive = active === category.id
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category.id)}
            className={`relative inline-flex min-h-[44px] items-center rounded-[8px] px-3 text-[12.5px] transition-colors duration-300 sm:px-4 ${
              isActive ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="work-filter-pill"
                className="absolute inset-0 rounded-[8px] bg-elevated"
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 38 }
                }
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{category.label}</span>
          </button>
        )
      })}
    </div>
  )
}