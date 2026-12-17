import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('theme') !== 'light'
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)

    localStorage.setItem(
      'theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  return (
    <header
      className="flex h-20 items-center justify-between
                 border-b border-(--border)
                 bg-(--surface) px-6"
    >
      <Logo />

      <div className="flex items-center gap-5">
        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          className="rounded-xl border border-(--border)
                     p-3 transition hover:text-brand"
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        <div
          className="flex h-11 w-11 items-center justify-center
                     rounded-full border border-(--border)
                     bg-(--background) font-semibold"
        >
          ST
        </div>
      </div>
    </header>
  )
}