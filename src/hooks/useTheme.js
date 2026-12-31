import { useEffect, useState } from 'react'

/** Light/dark theme. The initial value is set by the inline script in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  return [theme, toggle]
}
