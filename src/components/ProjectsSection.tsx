import { useState } from 'react'
import { projects, type Project } from '../data/projects'
import { ProjectModal } from './ProjectModal'

export function ProjectsSection() {
  const [showArchive, setShowArchive] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const featuredCount = projects.filter((project) => project.featured).length
  const visibleProjects = showArchive ? projects : projects.filter((project) => project.featured)

  return (
    <section id="projects" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="m-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
              Selected work
            </p>
            <h2 className="mt-3 mb-0 text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>
          </div>

          <div className="inline-flex self-start rounded-md border border-border bg-surface p-1 sm:self-auto">
            <button
              type="button"
              onClick={() => setShowArchive(false)}
              className={`rounded px-3 py-2 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                !showArchive
                  ? 'bg-card text-ink shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
              aria-pressed={!showArchive}
            >
              Featured ({featuredCount})
            </button>
            <button
              type="button"
              onClick={() => setShowArchive(true)}
              className={`rounded px-3 py-2 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                showArchive
                  ? 'bg-card text-ink shadow-sm'
                  : 'text-muted hover:text-ink'
              }`}
              aria-pressed={showArchive}
            >
              Full Archive ({projects.length})
            </button>
          </div>
        </div>

        <div className={showArchive ? 'mt-8 grid gap-4 md:grid-cols-2' : 'mt-8 grid gap-5 lg:grid-cols-3'}>
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className="flex min-h-[390px] flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent/60 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-muted">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-5 mb-0 text-xl font-bold leading-7 tracking-tight">{project.title}</h3>
              <p className="mt-3 mb-0 text-sm leading-6 text-muted">{project.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.slice(0, 5).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted"
                  >
                    {item}
                  </span>
                ))}
                {project.stack.length > 5 && (
                  <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted">
                    +{project.stack.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-md bg-accent px-3.5 text-xs font-semibold text-white no-underline transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    Live Demo
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex h-10 items-center rounded-md border border-border px-3.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  View Details
                </button>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-md border border-border px-3.5 text-xs font-semibold text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="inline-flex h-10 items-center rounded-md bg-surface px-3.5 font-mono text-[10px] text-muted">
                    Repo soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}
