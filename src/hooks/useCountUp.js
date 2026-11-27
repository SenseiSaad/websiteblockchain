import { useEffect, useRef, useState } from 'react'

/**
 * Counts from 0 to `target` once `active` turns true. Uses rAF and an
 * ease-out curve. Reduced motion is handled by the caller passing duration 0.
 */
export function useCountUp(target, { active, duration = 1600 } = {}) {
  const [value, setValue] = useState(0)
  const frame = useRef(0)

  useEffect(() => {
    if (!active) return
    if (duration === 0) {
      setValue(target)
      return
    }

    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [target, active, duration])

  return value
}