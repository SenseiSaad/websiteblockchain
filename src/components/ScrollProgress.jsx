import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'

/** Thin reading-progress bar pinned above the navbar. */
export function ScrollProgress() {
  const barRef = useRef(null)
  useScrollProgress(barRef)

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-ink"
      />
    </div>
  )
}