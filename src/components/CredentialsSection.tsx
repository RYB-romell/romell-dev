import { Award, Download, FileText, GraduationCap, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { RESUME_PDF_FILENAME, RESUME_PDF_PATH, useResumePdfAvailability } from '../hooks/useResumePdfAvailability'
import { useLanguage } from '../i18n/useLanguage'

export function CredentialsSection() {
  const { lang, t } = useLanguage()
  const pdfAvailability = useResumePdfAvailability()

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

          <article className="rounded-2xl border border-border bg-surface p-5 sm:col-span-2 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-accent">
                <FileText size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="m-0 text-lg font-bold">{t.navigation.resume}</h3>
                <p className="mt-2 mb-0 text-sm leading-6 text-muted">
                  {pdfAvailability === 'available'
                    ? t.resume.printNote
                    : pdfAvailability === 'error'
                      ? t.resume.checkFailed
                      : t.resume.missingPdf}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
              <Link
                to="/resume"
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-semibold text-white no-underline hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {t.buttons.viewResume}
              </Link>
              {pdfAvailability === 'available' ? (
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_PDF_FILENAME}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-ink no-underline hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download size={15} aria-hidden="true" />
                  {t.buttons.downloadPdf}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-10 cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-muted"
                >
                  <Download size={15} aria-hidden="true" />
                  {pdfAvailability === 'checking'
                    ? t.resume.downloadPending
                    : pdfAvailability === 'error'
                      ? t.resume.pdfStatusUnknown
                      : t.resume.pdfComingSoon}
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
