import { useEffect, useRef, useState } from 'react'
import { navigation, profile } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = navigation.map(({ id }) => id)

function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={theme === 'dark' ? 'Bring up the sun' : 'Bring on the night'}
      className="grid size-11 place-items-center md:-mr-3"
    >
      <svg
        viewBox="0 0 20 20"
        width="20"
        height="20"
        aria-hidden="true"
        className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${theme === 'dark' ? 'rotate-180' : ''}`}
      >
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  )
}

export default function Header({ theme, onToggleTheme }) {
  const active = useActiveSection(sectionIds)
  const [overHero, setOverHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting), {
      rootMargin: '-72px 0px 0px 0px',
    })
    observer.observe(document.getElementById('home'))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current.focus()
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onResize = () => setMenuOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const surface = overHero
    ? `border-transparent text-white in-data-[theme=light]:text-midnight ${menuOpen ? 'bg-night in-data-[theme=light]:bg-paper' : ''}`
    : 'bg-paper text-ink border-line'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${surface}`}>
      <div className="shell flex h-[4.5rem] items-center justify-between">
        <a href="#home" className="py-2 text-xl font-semibold tracking-tight">
          {profile.name}
        </a>

        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className="group relative py-2"
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-0.5 origin-left transition-transform duration-300 ease-out ${
                    active === id ? 'scale-x-100 bg-marigold' : 'scale-x-0 bg-current group-hover:scale-x-100'
                  }`}
                />
              </a>
            ))}
          </nav>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 min-h-11 px-2 md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          menuOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="shell h-[calc(100dvh-4.5rem)] overflow-y-auto">
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-t border-current/20">
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-3xl font-semibold tracking-tight"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="border-t border-current/20 py-5">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="link">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
