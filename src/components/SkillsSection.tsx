import { useMemo } from 'react'
import { currentlyExploringLocalized, skillCategories } from '../data/skills'
import { useLanguage } from '../i18n/useLanguage'

export function SkillsSection() {
  const { lang, t } = useLanguage()
  const groupedCategories = useMemo(() => {
    const grouped = new Map<string, typeof skillCategories>()
    for (const category of skillCategories) {
      const title = category.localized.title[lang]
      grouped.set(title, [...(grouped.get(title) ?? []), category])
    }
    return [...grouped.entries()]
  }, [lang])

  return (
    <section id="skills" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {t.sections.technicalProfile}
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.sections.skills}
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {groupedCategories.map(([title, categories]) => (
            <article key={title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h3 className="m-0 border-b border-border pb-4 text-base font-bold">{title}</h3>
              <div className="space-y-5 pt-5">
                {categories.map((category) => (
                  <div key={category.id}>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 font-mono text-[10px] ${
                        category.proficiency === 'Used in projects'
                          ? 'border-accent/30 bg-surface text-accent'
                          : 'border-border bg-bg text-muted'
                      }`}
                    >
                      {category.localized.proficiency[lang]}
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {category.localized.skills[lang].map((skill) => (
                        <span key={skill} className="rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-4 rounded-2xl border border-accent/30 bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                {t.status.currentlyExploring}
              </p>
              <h3 className="mt-2 mb-0 text-lg font-semibold">{t.sections.skills}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentlyExploringLocalized.map((item) => (
                <span key={item.en} className="rounded-lg border border-accent/30 bg-card px-3 py-2 font-mono text-xs text-ink">
                  {item[lang]}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
