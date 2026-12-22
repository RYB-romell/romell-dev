import { ArrowRight, Globe2, GraduationCap, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="m-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
              About
            </p>
            <h2 className="mt-4 mb-0 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Engineering with a practical lens
            </h2>
            <p className="mt-6 mb-0 max-w-xl text-base leading-8 text-muted">
              I am interested in building clear, useful software and understanding the problem before choosing the implementation.
              My direction combines full-stack development with applied AI and intelligent systems while Cloud and DevOps remain an active learning area.
            </p>
          </div>

          <div className="grid gap-4">
            <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Education
                  </p>
                  <h3 className="mt-2 mb-1 text-lg font-semibold text-ink">
                    {profile.education.degree}
                  </h3>
                  <p className="m-0 text-sm leading-6 text-muted">
                    {profile.education.institution}
                  </p>
                  <p className="mt-2 mb-0 font-mono text-xs text-accent">
                    Graduated {profile.education.graduation}
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
                  <Globe2 size={20} />
                </div>
                <div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Languages &amp; Availability
                  </p>
                  <p className="mt-2 mb-1 text-sm font-semibold text-ink">
                    {profile.language}
                  </p>
                  <p className="m-0 text-sm leading-6 text-muted">
                    Buea, Cameroon · Open to local &amp; remote opportunities
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-border bg-surface p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-card text-accent">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      Résumé
                    </p>
                    <p className="mt-2 mb-0 text-sm font-semibold text-ink">
                      CV PDF available on request / coming soon
                    </p>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-ink no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Request via email
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
