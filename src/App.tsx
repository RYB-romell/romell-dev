import { useCallback, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ResumePage } from './pages/ResumePage'
import { useLanguage } from './i18n/useLanguage'

type Theme = 'light' | 'dark'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 0)

    return () => window.clearTimeout(timeout)
  }, [pathname, hash])

  return null
}

function App() {
  const { t } = useLanguage()
  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem('romell-theme') === 'dark' ? 'dark' : 'light'
  })
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('romell-theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-bg text-ink">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white no-underline shadow-lg transition-transform focus:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent motion-reduce:transition-none"
      >
        {t.buttons.skipToContent}
      </a>
      <ScrollManager />
      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenCommandPalette={openPalette} />

      <Routes>
        <Route path="/" element={<HomePage onOpenCommandPalette={openPalette} />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <CommandPalette
        isOpen={paletteOpen}
        onOpen={openPalette}
        onClose={closePalette}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  )
}

export default App
