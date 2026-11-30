import { useState } from 'react'
import { LuMoon, LuSun } from 'react-icons/lu'

const THEME_COLORS = { dark: '#0d1218', light: '#f6f3ee' }

function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme)
  const next = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* preferência só vale nesta visita */
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggle}
      aria-label={next === 'light' ? 'Usar tema claro' : 'Usar tema escuro'}
    >
      {theme === 'dark' ? <LuSun aria-hidden="true" /> : <LuMoon aria-hidden="true" />}
    </button>
  )
}
