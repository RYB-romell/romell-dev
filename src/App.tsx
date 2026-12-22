import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'

type Theme = 'light' | 'dark'

const sections = [
  { id: 'projects', label: 'Projects', phase: 'Phase 4' },
  { id: 'experience', label: 'Experience', phase: 'Phase 4' },
  { id: 'skills', label: 'Skills', phase: 'Phase 4' },
] as const

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('romell-theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('romell-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {sections.map(({ id, label, phase }) => (
            <section
              key={id}
              id={id}
              className="border-t border-border py-10 sm:py-14"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="m-0 text-2xl font-semibold tracking-tight">{label}</h2>
                <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                  {phase} placeholder
                </span>
              </div>
            </section>
          ))}
        </div>

        <AboutSection />

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <section
            id="contact"
            className="border-t border-border py-10 sm:py-14"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="m-0 text-2xl font-semibold tracking-tight">Contact</h2>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
                Phase 4 placeholder
              </span>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
