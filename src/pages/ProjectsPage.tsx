import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects, type ProjectTier } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'
import { ProjectPreview } from '../components/ProjectPreview'

type ProjectFilter = 'all' | ProjectTier

export function ProjectsPage() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'featured', label: t.filters.featured },
    { id: 'archive', label: t.filters.archive },
    { id: 'mini', label: t.filters.miniBuilds },
  ]
  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.tier === filter)

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto min-h-[70vh] max-w-7xl px-4 py-10 outline-none sm:px-7 sm:py-16">
      <header className="border-b border-border pb-7">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{t.sections.selectedWork}</p>
        <h1 className="mt-3 mb-0 text-4xl font-bold tracking-tight sm:text-5xl">{t.sections.projects}</h1>
        <p className="mt-4 mb-0 max-w-2xl text-sm leading-7 text-muted">
          {lang === 'en'
            ? 'A collection of featured work, archived projects, and small builds.'
            : 'Une sélection de projets à la une, d’archives et de mini-projets.'}
        </p>
      </header>

      <div className="my-6 flex flex-wrap gap-2" role="group" aria-label={t.sections.projects}>
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            aria-pressed={filter === id}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              filter === id
                ? 'border-ink bg-ink text-bg'
                : 'border-border bg-card text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {label}
            <span className="ml-2 font-mono text-[10px] opacity-70">
              {id === 'all' ? projects.length : projects.filter((project) => project.tier === id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article key={project.id} className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-4 sm:p-5">
            <ProjectPreview project={project} />
            <div className="flex flex-1 flex-col pt-4">
              <span className="font-mono text-[10px] text-accent">{project.localized.status[lang]}</span>
              <h2 className="mt-2 mb-0 text-lg font-bold leading-6 text-ink">{project.localized.title[lang]}</h2>
              <p className="mt-2 mb-0 line-clamp-3 text-sm leading-6 text-muted">{project.localized.summary[lang]}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.localized.stack[lang].slice(0, 4).map((skill) => (
                  <span key={skill} className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[9px] text-muted">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-3.5 text-xs font-semibold text-white no-underline hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t.buttons.caseStudy}
                  <ArrowRight size={14} />
                </Link>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-muted no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {t.buttons.liveDemo}
                    <ArrowUpRight size={13} />
                  </a>
                )}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center rounded-xl border border-border px-3.5 text-xs font-semibold text-ink no-underline hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="font-mono text-[9px] text-muted">{t.buttons.repoSoon}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
