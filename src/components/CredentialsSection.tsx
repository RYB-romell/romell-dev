import { Award, GraduationCap, UsersRound } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

export function CredentialsSection() {
  const { lang, t } = useLanguage()

  return (
    <section id="credentials" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {t.sections.credentials}
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.sections.education}
        </h2>

        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card p-5 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface text-accent">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="m-0 text-lg font-bold">{t.sections.education}</h3>
                <p className="mt-4 mb-1 font-semibold text-ink">{profile.education.localized.degree[lang]}</p>
                <p className="m-0 text-sm leading-6 text-muted">{profile.education.localized.institution[lang]}</p>
                <p className="mt-3 mb-0 font-mono text-xs text-accent">{profile.education.localized.studyPeriod[lang]}</p>
              </div>
            </div>
          </article>

          {profile.community.map((membership) => (
            <article key={membership.name} className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-accent">
                  <UsersRound size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="m-0 text-lg font-bold">{t.sections.community}</h3>
                  <p className="mt-4 mb-1 font-semibold text-ink">{membership.localized.name[lang]}</p>
                  <p className="m-0 font-mono text-xs text-muted">{membership.localized.status[lang]}</p>
                </div>
              </div>
            </article>
          ))}

          <article className="rounded-2xl border border-border bg-card p-5 sm:col-span-2 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-accent">
                <Award size={19} aria-hidden="true" />
              </span>
              <h3 className="m-0 text-lg font-bold">{t.sections.certifications}</h3>
            </div>
            <ul className="mt-5 grid gap-3 p-0 sm:grid-cols-3">
              {profile.certifications.map((certification) => (
                <li key={certification.name} className="list-none rounded-xl border border-border bg-bg p-4">
                  <p className="m-0 text-sm font-semibold leading-6 text-ink">{certification.localized.name[lang]}</p>
                  <p className="mt-2 mb-0 text-xs leading-5 text-muted">{certification.localized.issuer[lang]}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
