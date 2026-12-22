import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { RobotMark } from './RobotMark'

type NavbarProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

const links = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-ink no-underline outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          onClick={closeMenu}
          aria-label="Romell.dev, back to top"
        >
          <RobotMark className="shrink-0" />
          <span className="text-base font-bold tracking-tight">Romell.dev</span>
        </a>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted no-underline transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-card px-5 py-3 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="border-b border-border py-3 text-sm font-semibold text-ink no-underline last:border-b-0 hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
