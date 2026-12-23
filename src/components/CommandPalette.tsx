import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Command, Languages, Moon, Sun, Copy } from 'lucide-react'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

type CommandPaletteProps = {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

type PaletteCommand = {
  id: string
  label: string
  category: string
  action: () => void
  icon: typeof ArrowUpRight
}

export function CommandPalette({
  isOpen,
  onOpen,
  onClose,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const { lang, setLang, t } = useLanguage()
  const navigate = useNavigate()
  const dialogRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)
  const previousOverflow = useRef('')
  const [query, setQuery] = useState('')
  const [copyMessage, setCopyMessage] = useState('')

  const closePalette = useCallback(() => {
    onClose()
    setQuery('')
    setCopyMessage('')
  }, [onClose])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!isOpen) {
          previouslyFocused.current = document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null
          onOpen()
        } else {
          closePalette()
        }
      }
      if (isOpen && event.key === 'Escape') closePalette()
      if (isOpen && event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), a[href]',
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [closePalette, isOpen, onOpen])

  useEffect(() => {
    if (isOpen) {
      previousOverflow.current = document.body.style.overflow
      previouslyFocused.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : previouslyFocused.current
      document.body.style.overflow = 'hidden'
      inputRef.current?.focus()
      return () => {
        document.body.style.overflow = previousOverflow.current
        previouslyFocused.current?.focus()
      }
    }
    document.body.style.overflow = previousOverflow.current
  }, [isOpen])

  const commands = useMemo<PaletteCommand[]>(() => {
    const navigation = [
      { id: 'home', label: t.navigation.home, category: t.commandPalette.label, to: '/' },
      { id: 'projects', label: t.navigation.projects, category: t.commandPalette.label, to: '/projects' },
      { id: 'resume', label: t.navigation.resume, category: t.commandPalette.label, to: '/resume' },
      ...projects.map((project) => ({
        id: project.slug,
        label: project.localized.title[lang],
        category: t.caseStudy.label,
        to: `/projects/${project.slug}`,
      })),
      ...([
        ['experience', t.navigation.experience],
        ['skills', t.navigation.skills],
        ['credentials', t.sections.credentials],
        ['contact', t.navigation.contact],
      ] as const).map(([id, label]) => ({
        id,
        label,
        category: t.navigation.home,
        to: `/#${id}`,
      })),
    ]

    return [
      ...navigation.map((item) => ({
        id: item.id,
        label: item.label,
        category: item.category,
        action: () => navigate(item.to),
        icon: ArrowUpRight,
      })),
      {
        id: 'theme',
        label: t.commandPalette.toggleTheme,
        category: t.navigation.theme,
        action: onToggleTheme,
        icon: theme === 'light' ? Moon : Sun,
      },
      {
        id: 'language',
        label: t.commandPalette.switchLanguage,
        category: 'EN | FR',
        action: () => setLang(lang === 'en' ? 'fr' : 'en'),
        icon: Languages,
      },
      {
        id: 'copy-email',
        label: t.commandPalette.copyEmail,
        category: profile.contact.email,
        action: () => {
          void (async () => {
            try {
              await navigator.clipboard.writeText(profile.contact.email)
              setCopyMessage(t.commandPalette.copiedEmail)
            } catch {
              setCopyMessage(t.commandPalette.copyFailed)
            }
          })()
        },
        icon: Copy,
      },
    ]
  }, [lang, navigate, onToggleTheme, setLang, t, theme])

  const filteredCommands = commands.filter((command) => {
    const search = `${command.label} ${command.category}`.toLocaleLowerCase(lang)
    return search.includes(query.trim().toLocaleLowerCase(lang))
  })

  const runCommand = (command: PaletteCommand) => {
    command.action()
    if (command.id !== 'copy-email') closePalette()
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-ink/45 px-4 pt-[12vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePalette()
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
      >
        <h2 id="command-palette-title" className="sr-only">{t.commandPalette.label}</h2>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Command size={18} className="shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.commandPalette.placeholder}
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            aria-label={t.commandPalette.placeholder}
          />
          <kbd className="hidden rounded border border-border bg-surface px-2 py-1 font-mono text-[10px] text-muted sm:inline">
            ESC
          </kbd>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filteredCommands.length ? filteredCommands.map((command) => {
            const Icon = command.icon
            return (
              <button
                key={command.id}
                type="button"
                onClick={() => runCommand(command)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Icon size={17} className="shrink-0 text-muted" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{command.label}</span>
                <span className="max-w-[40%] truncate font-mono text-[10px] text-muted">{command.category}</span>
              </button>
            )
          }) : (
            <p className="px-3 py-8 text-center text-sm text-muted">{t.commandPalette.noResults}</p>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <span role="status" className="text-xs text-muted">{copyMessage}</span>
          <span className="font-mono text-[10px] text-muted">{t.commandPalette.shortcut}</span>
        </div>
      </section>
    </div>
  )
}
