import { useEffect, useRef } from 'react'

/**
 * Cursor-follow spotlight. Writes --spot-x / --spot-y on the element so the
 * gradient is painted in CSS without re-rendering React.
 */
export function useSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let frame = 0
    const onMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const rect = element.getBoundingClientRect()
        element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
        element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
      })
    }

    element.addEventListener('pointermove', onMove)
    return () => {
      element.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}