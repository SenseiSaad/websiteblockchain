import { createContext, useContext } from 'react'

export const ThemeContext = createContext(null)

/** Read the current theme and the animated toggle. Must sit inside ThemeProvider. */
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>')
  return context
}