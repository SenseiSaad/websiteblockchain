import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from '../hooks/useTheme'

const STORAGE_KEY = 'theme'

function systemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function storedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

/**
 * Owns theme state for the whole app so both toggle instances stay in sync.
 * The initial value is written by the inline script in index.html.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0D0D0F' : '#F4F3EF')
  }, [theme])

  // Follow OS changes until the visitor makes an explicit choice.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!storedTheme()) {
        const next = media.matches ? 'dark' : 'light'
        setTheme(next)
        document.documentElement.dataset.theme = next
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  /**
   * Animated switch. View Transitions gives a circular reveal from the button;
   * other browsers get a 300ms colour transition. Reduced motion is instant.
   */
  const toggleTheme = useCallback(
    (event) => {
      const next =
        (document.documentElement.dataset.theme || theme) === 'dark' ? 'light' : 'dark'
      const root = document.documentElement
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const persist = () => {
        try {
          localStorage.setItem(STORAGE_KEY, next)
        } catch {
          /* private mode — the theme still applies for this session */
        }
      }

      if (!document.startViewTransition || reduceMotion) {
        if (!reduceMotion) {
          root.classList.add('theme-transition')
          window.setTimeout(() => root.classList.remove('theme-transition'), 320)
        }
        setTheme(next)
        document.documentElement.dataset.theme = next
        persist()
        return
      }

      const rect = event?.currentTarget?.getBoundingClientRect()
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 64
      const y = rect ? rect.top + rect.height / 2 : 32
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const transition = document.startViewTransition(() => {
        // Ensure React has painted the new theme before the snapshot resolves.
        flushSync(() => setTheme(next))
        document.documentElement.dataset.theme = next
        persist()
      })

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          )
        })
        .catch(() => {
          // A second toggle interrupted this reveal; the newer one takes over.
        })
    },
    [theme]
  )

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}