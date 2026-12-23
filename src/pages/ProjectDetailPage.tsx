import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'
import { ProjectPreview } from '../components/ProjectPreview'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projects[projectIndex]

  if (!project) {
    return (
      <main id="main-content" tabIndex={-1} className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-start justify-center px-5 py-16 outline-none sm:px-8">
        <h1 className="text-3xl font-bold">{t.caseStudy.notFound}</h1>
        <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <ArrowLeft size={16} />
          {t.buttons.backToProjects}
        </Link>
      </main>
    )
  }

  const previousProject = projects[projectIndex - 1]
  const nextProject = projects[projectIndex + 1]
  const challenges = project.challengesAndSolutions[lang]

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-8 outline-none sm:px-7 sm:py-14">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-muted no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        <ArrowLeft size={16} />
        {t.buttons.backToProjects}
      </Link>

      <header className="mt-8 border-b border-border pb-7">
        <p className="m-0 font-mono text-xs text-accent">{project.localized.status[lang]}</p>
        <h1 className="mt-3 mb-0 max-w-4xl break-words text-3xl font-bold tracking-tight sm:text-5xl">
          {project.localized.title[lang]}
        </h1>
        <p className="mt-4 mb-0 max-w-3xl text-base leading-7 text-muted">{project.localized.summary[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-white no-underline hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {t.buttons.liveDemo}
              <ArrowUpRight size={15} />
            </a>
          )}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-xl border border-border px-4 text-sm font-semibold text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              GitHub
            </a>
          ) : (
            <span className="inline-flex h-11 items-center rounded-xl border border-border bg-surface px-4 font-mono text-xs text-muted">
              {t.buttons.repoSoon}
            </span>
          )}
        </div>
      </header>

      <ProjectPreview project={project} className="mt-7" />

      <section className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <h2 className="m-0 text-lg font-bold">{t.caseStudy.architecture}</h2>
        {project.architectureFlow.length > 0 ? (
          <ol className="mt-4 flex flex-wrap items-center gap-2 p-0">
            {project.architectureFlow.map((step, index) => (
              <li key={step} className="flex list-none items-center gap-2">
                <span className="rounded-xl border border-border bg-card px-3 py-2 font-mono text-xs text-ink">{step}</span>
                {index < project.architectureFlow.length - 1 && <ArrowRight size={14} className="text-accent" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 mb-0 text-sm text-muted">{t.caseStudy.detailsPending}</p>
        )}
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {[
          [t.caseStudy.problem, project.localized.problem[lang]],
          [t.caseStudy.role, project.localized.role[lang]],
          [t.caseStudy.approach, project.localized.approach[lang]],
        ].map(([heading, copy]) => (
          <section key={heading} className="rounded-2xl border border-border bg-card p-5 sm:p-6 md:last:col-span-2">
            <h2 className="m-0 text-lg font-bold">{heading}</h2>
            <p className="mt-3 mb-0 text-sm leading-7 text-muted">{copy}</p>
          </section>
        ))}
      </div>

      <section className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="m-0 text-lg font-bold">{t.caseStudy.highlights}</h2>
        {project.localized.highlights[lang].length ? (
          <ul className="mt-4 mb-0 space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
            {project.localized.highlights[lang].map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        ) : (
          <p className="mt-3 mb-0 text-sm text-muted">{t.caseStudy.detailsPending}</p>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="m-0 text-lg font-bold">{t.caseStudy.challenges}</h2>
        {challenges.length ? (
          <ul className="mt-4 mb-0 space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
            {challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}
          </ul>
        ) : (
          <p className="mt-3 mb-0 text-sm text-muted">{t.caseStudy.detailsPending}</p>
        )}
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <h2 className="m-0 text-lg font-bold">{t.caseStudy.techStack}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.localized.stack[lang].map((technology) => (
            <span key={technology} className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
              {technology}
            </span>
          ))}
        </div>
      </section>

      <nav className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2" aria-label={t.caseStudy.label}>
        {previousProject ? (
          <Link to={`/projects/${previousProject.slug}`} className="rounded-xl border border-border p-4 text-sm no-underline hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <span className="block font-mono text-[10px] text-muted">{t.buttons.previousProject}</span>
            <span className="mt-1 block font-semibold text-ink">{previousProject.localized.title[lang]}</span>
          </Link>
        ) : <span />}
        {nextProject && (
          <Link to={`/projects/${nextProject.slug}`} className="rounded-xl border border-border p-4 text-right text-sm no-underline hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <span className="block font-mono text-[10px] text-muted">{t.buttons.nextProject}</span>
            <span className="mt-1 block font-semibold text-ink">{nextProject.localized.title[lang]}</span>
          </Link>
        )}
      </nav>
    </main>
  )
}
