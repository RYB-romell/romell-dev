import { currentlyExploring, skillCategories } from '../data/skills'

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="m-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Technical profile
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Skills</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {skillCategories.map((category) => (
            <article
              key={`${category.id}-${category.proficiency}`}
              className="rounded-lg border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <h3 className="m-0 text-base font-bold">{category.title}</h3>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                    category.proficiency === 'Used in projects'
                      ? 'border-accent/30 bg-surface text-accent'
                      : 'border-border bg-surface text-muted'
                  }`}
                >
                  {category.proficiency}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-4 rounded-lg border border-accent/30 bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Currently Exploring
              </p>
              <p className="mt-2 mb-0 text-sm text-muted">Active learning areas, not established expertise.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentlyExploring.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-accent/30 bg-card px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
