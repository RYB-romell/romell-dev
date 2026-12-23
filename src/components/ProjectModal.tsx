import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#1A120E]/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-lg border border-border bg-card p-5 text-ink shadow-2xl sm:rounded-lg sm:p-8"
      >
        <div className="flex items-start justify-between gap-5 border-b border-border pb-5">
          <div>
            <p className="m-0 font-mono text-xs text-accent">{project.status}</p>
            <h2 id="project-modal-title" className="mt-2 mb-0 text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Close project details"
          >
            <span aria-hidden="true" className="text-xl leading-none">×</span>
          </button>
        </div>

        <div className="grid gap-7 py-6 sm:grid-cols-2">
          <section>
            <h3 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">Problem</h3>
            <p className="mt-3 mb-0 text-sm leading-7 text-ink">{project.problem}</p>
          </section>
          <section>
            <h3 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">Role</h3>
            <p className="mt-3 mb-0 text-sm leading-7 text-ink">{project.role}</p>
          </section>
        </div>

        <section className="border-t border-border pt-6">
          <h3 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Approach &amp; Architecture
          </h3>
          <p className="mt-3 mb-0 text-sm leading-7 text-muted">{project.approach}</p>
        </section>

        <section className="mt-7 border-t border-border pt-6">
          <h3 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Verified Highlights
          </h3>
          <ul className="mt-3 mb-0 space-y-2 pl-5 text-sm leading-6 text-ink">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="mt-7 border-t border-border pt-6">
          <h3 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">Tech Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-6">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-md bg-accent px-4 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Live Demo
            </a>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-md border border-border px-4 text-sm font-semibold text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              GitHub Repository
            </a>
          ) : (
            <span className="inline-flex h-11 items-center rounded-md border border-border bg-surface px-4 font-mono text-xs text-muted">
              Repo link coming soon
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
