import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'

type Theme = 'light' | 'dark'

const sections = [
  { id: 'projects', label: 'Projects', phase: 'Phase 3' },
  { id: 'experience', label: 'Experience', phase: 'Phase 4' },
  { id: 'skills', label: 'Skills', phase: 'Phase 4' },
  { id: 'about', label: 'About', phase: 'Phase 4' },
  { id: 'contact', label: 'Contact', phase: 'Phase 4' },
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
        <section className="mx-auto flex max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Design system preview
            </p>
            <h1 className="m-0 text-4xl font-bold tracking-tight sm:text-5xl">
              Romell.dev
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Warm editorial engineering meets a restrained portfolio shell.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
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
      </main>

      <Footer />
    </div>
  )
}

export default App
