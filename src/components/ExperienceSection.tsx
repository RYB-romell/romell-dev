import { BriefcaseBusiness } from 'lucide-react'
import { experience } from '../data/experience'
import { useLanguage } from '../i18n/useLanguage'

export function ExperienceSection() {
  const { lang, t } = useLanguage()

  return (
    <section id="experience" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {t.sections.practicalExperience}
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.sections.experience}
        </h2>

        {experience.map((item) => (
          <article
            key={item.id}
            className="grid gap-7 rounded-2xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-[250px_1fr]"
          >
            <div className="border-b border-border pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-surface text-accent">
                <BriefcaseBusiness size={20} aria-hidden="true" />
              </div>
              <p className="mt-5 mb-0 font-mono text-xs text-accent">{item.localized.period[lang]}</p>
              <p className="mt-2 mb-0 font-mono text-[10px] text-muted">{item.duration}</p>
              <h3 className="mt-5 mb-1 text-xl font-bold text-ink">{item.company}</h3>
              <p className="m-0 text-sm font-semibold text-ink">{item.localized.role[lang]}</p>
              <p className="mt-2 mb-0 text-sm text-muted">{item.localized.location[lang]}</p>
            </div>

            <div>
              <p className="m-0 text-sm leading-7 text-muted">{item.localized.summary[lang]}</p>
              <ul className="mt-5 mb-0 space-y-3 pl-5 text-sm leading-6 text-ink marker:text-accent">
                {item.localized.bullets[lang].map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.localized.stack[lang].map((technology) => (
                  <span key={technology} className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[10px] text-muted">
                    {technology}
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
