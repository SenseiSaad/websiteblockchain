import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

/**
 * Soft monochrome glow that trails the pointer. Desktop pointers only, and
 * disabled for reduced motion. One rAF loop that sleeps once it settles.
 */
export function CursorGlow() {
  const glowRef = useRef(null)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const node = glowRef.current
    if (!node || !finePointer || reduceMotion) return

    const position = { x: window.innerWidth / 2, y: window.innerHeight / 3 }
    const target = { ...position }
    let frame = 0

    const render = () => {
      position.x += (target.x - position.x) * 0.12
      position.y += (target.y - position.y) * 0.12
      node.style.transform = `translate3d(${position.x - 260}px, ${position.y - 260}px, 0)`

      const settled =
        Math.abs(target.x - position.x) < 0.5 && Math.abs(target.y - position.y) < 0.5
      frame = settled ? 0 : requestAnimationFrame(render)
    }

    const onMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY
      if (!frame) frame = requestAnimationFrame(render)
    }

    node.style.transform = `translate3d(${position.x - 260}px, ${position.y - 260}px, 0)`
    node.style.opacity = '1'
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      node.style.opacity = '0'
    }
  }, [finePointer, reduceMotion])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] h-[520px] w-[520px] opacity-0 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, var(--glow) 0%, transparent 62%)',
      }}
    />
  )
}