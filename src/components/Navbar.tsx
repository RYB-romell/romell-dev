import { useState } from 'react'
import { Command, Menu, Moon, Sun, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RobotMark } from './RobotMark'
import { useLanguage } from '../i18n/useLanguage'

type NavbarProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onOpenCommandPalette: () => void
}

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const links = [
    [t.navigation.projects, '/projects'],
    [t.navigation.resume, '/resume'],
    [t.navigation.experience, '/#experience'],
    [t.navigation.skills, '/#skills'],
    [t.sections.credentials, '/#credentials'],
    [t.navigation.contact, '/#contact'],
  ] as const

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-7"
        aria-label={t.navigation.home}
      >
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Romell.dev"
        >
          <RobotMark className="shrink-0" />
          <span className="text-base font-bold tracking-tight">Romell.dev</span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-xs font-medium text-muted no-underline transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:px-3 xl:text-sm"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="inline-flex items-center rounded-md border border-border bg-card p-0.5 font-mono text-[10px]">
            {(['en', 'fr'] as const).map((language) => (
              <button
                key={language}
                type="button"
                onClick={() => language !== lang && toggleLang()}
                aria-pressed={lang === language}
                aria-label={language === 'en' ? 'English' : 'Français'}
                className={`rounded px-2 py-1.5 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  lang === language ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {language}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden h-9 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
            aria-label={`${t.commandPalette.open} (${t.commandPalette.shortcut})`}
            title={t.commandPalette.open}
          >
            <Command size={14} />
            <span className="font-mono text-[10px]">K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={t.navigation.theme}
            title={t.navigation.theme}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.navigation.closeMenu : t.navigation.menu}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-border bg-card px-4 py-3 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                onClick={closeMenu}
                className="border-b border-border py-3 text-sm font-semibold text-ink no-underline last:border-b-0 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onOpenCommandPalette()
              }}
              className="mt-3 flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-surface text-sm font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Command size={15} />
              {t.commandPalette.open}
              <span className="font-mono text-xs text-muted">{t.commandPalette.shortcut}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
