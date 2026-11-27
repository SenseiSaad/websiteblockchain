import { useEffect, useRef } from 'react'

/**
 * Subtle magnetic pull for primary actions. Writes a translate directly to the
 * node on pointer move — no React state, no layout reads on scroll.
 * Disabled for touch and reduced-motion users.
 */
export function useMagnetic(strength = 6) {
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
    element.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)'

    const onMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const rect = element.getBoundingClientRect()
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    }
    const onLeave = () => {
      element.style.transform = 'translate3d(0, 0, 0)'
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
      element.style.transform = ''
    }
  }, [strength])

  return ref
}