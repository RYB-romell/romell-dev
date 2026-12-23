import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'
import { ProjectPreview } from './ProjectPreview'

export function FeaturedProjects() {
  const { lang, t } = useLanguage()
  const featured = projects.filter((project) => project.tier === 'featured')

  return (
    <section id="projects" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              {t.sections.selectedWork}
            </p>
            <h2 className="mt-3 mb-0 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.sections.projects}
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-accent no-underline hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-auto"
          >
            {t.buttons.viewArchive}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featured.map((project, index) => (
            <article
              key={project.id}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/60 sm:p-5 ${
                index === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <ProjectPreview project={project} />
              <div className="flex flex-1 flex-col pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-accent">{project.localized.status[lang]}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {String(index + 1).padStart(2, '0')} / 03
                  </span>
                </div>
                <h3 className="mt-3 mb-0 text-xl font-bold leading-7 tracking-tight text-ink">
                  {project.localized.title[lang]}
                </h3>
                <p className="mt-2 mb-0 line-clamp-2 text-sm leading-6 text-muted">
                  {project.localized.problem[lang]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.localized.stack[lang].slice(0, 5).map((item) => (
                    <span key={item} className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-muted">
                      {item}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-muted">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-xs font-semibold text-bg no-underline transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {t.buttons.caseStudy}
                    <ArrowRight size={14} />
                  </Link>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 text-xs font-semibold text-muted no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {t.buttons.liveDemo}
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center rounded-lg border border-border px-3.5 text-xs font-semibold text-ink no-underline hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      GitHub
                    </a>
                  ) : (
                    <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[9px] text-muted">
                      {t.buttons.repoSoon}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
