import { experience } from '../data/experience'

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="m-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Experience
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Practical experience</h2>

        {experience.map((item) => (
          <article
            key={item.id}
            className="grid gap-8 rounded-lg border border-border bg-card p-5 sm:p-8 lg:grid-cols-[240px_1fr]"
          >
            <div className="border-b border-border pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <p className="m-0 font-mono text-xs text-accent">{item.period}</p>
              <p className="mt-3 mb-0 font-mono text-xs text-muted">{item.duration}</p>
              <h3 className="mt-5 mb-1 text-xl font-bold">{item.company}</h3>
              <p className="m-0 text-sm font-semibold text-muted">{item.role}</p>
              <p className="mt-3 mb-0 text-sm text-muted">{item.location}</p>
            </div>

            <div>
              <p className="m-0 text-base leading-7 text-muted">{item.summary}</p>
              <ul className="mt-5 mb-0 space-y-3 pl-5 text-sm leading-6 text-ink">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.stack.map((itemName) => (
                  <span
                    key={itemName}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
                  >
                    {itemName}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
