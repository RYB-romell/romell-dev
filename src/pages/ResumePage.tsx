import { useCallback, useState } from 'react'
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ResumePdfModal } from '../components/ResumePdfModal'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillCategories } from '../data/skills'
import { RESUME_PDF_FILENAME, RESUME_PDF_PATH, useResumePdfAvailability } from '../hooks/useResumePdfAvailability'
import { useLanguage } from '../i18n/useLanguage'

export function ResumePage() {
  const { lang, t } = useLanguage()
  const pdfAvailability = useResumePdfAvailability()
  const [previewOpen, setPreviewOpen] = useState(false)
  const closePreview = useCallback(() => setPreviewOpen(false), [])
  const selectedProjects = projects.filter((project) => project.featured && !project.needsConfirmation)

  return (
    <main id="main-content" tabIndex={-1} className="resume-page outline-none px-4 py-8 sm:px-7 sm:py-12">
      <div className="print:hidden mx-auto mb-5 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-semibold text-muted no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.buttons.backHome}
        </Link>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm font-semibold text-ink hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4"
          >
            <ExternalLink size={15} aria-hidden="true" />
            {t.buttons.previewPdf}
          </button>
          {pdfAvailability === 'available' ? (
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_PDF_FILENAME}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent px-3 text-sm font-semibold text-white no-underline hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:px-4"
            >
              <Download size={15} aria-hidden="true" />
              {t.buttons.downloadPdf}
            </a>
          ) : (
            <button
              type="button"
              disabled
              title={pdfAvailability === 'checking' ? t.resume.downloadPending : t.resume.pdfComingSoon}
              className="inline-flex min-h-10 cursor-not-allowed items-center gap-2 rounded-md bg-accent/60 px-3 text-sm font-semibold text-white sm:px-4"
            >
              <Download size={15} aria-hidden="true" />
              {pdfAvailability === 'checking'
                ? t.resume.downloadPending
                : pdfAvailability === 'error'
                  ? t.resume.pdfStatusUnknown
                  : t.resume.pdfComingSoon}
            </button>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-ink hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4"
          >
            <Printer size={15} aria-hidden="true" />
            {t.buttons.printSavePdf}
          </button>
        </div>
      </div>

      <article className="resume-document mx-auto max-w-4xl rounded-lg border border-border bg-card px-6 py-8 text-ink shadow-sm sm:px-10 sm:py-10">
        <header className="border-b-2 border-accent pb-6">
          <p className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
            {t.resume.eyebrow}
          </p>
          <h1 className="mt-2 mb-1 text-3xl font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
          <p className="m-0 text-sm font-medium leading-6 text-muted">
            {profile.localized.tagline[lang]}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <span>{profile.localized.location[lang]}</span>
            <span>{t.resume.availability}: {profile.localized.availability[lang]}</span>
            <span>{t.resume.languages}: {t.resume.english}</span>
            <a href={`mailto:${profile.contact.email}`} className="break-all text-accent underline underline-offset-2">
              {profile.contact.email}
            </a>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
              LinkedIn
            </a>
            <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
              GitHub
            </a>
          </div>
        </header>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.summary}</h2>
          <p className="m-0 text-sm leading-6 text-muted">{profile.localized.shortBio[lang]}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <p className="m-0"><strong>{t.hero.primary}:</strong> {profile.localized.positioning.primary[lang]}</p>
            <p className="m-0"><strong>{t.hero.secondary}:</strong> {profile.localized.positioning.secondary[lang]}</p>
          </div>
        </section>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.experience}</h2>
          {experience.map((item) => (
            <article key={item.id} className="resume-entry">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="m-0 text-base font-bold">{item.company} · {item.localized.role[lang]}</h3>
                <p className="m-0 font-mono text-[10px] text-muted">{item.localized.period[lang]} · {t.resume.eightWeeks}</p>
              </div>
              <p className="mt-1 mb-0 text-xs text-muted">{item.localized.location[lang]}</p>
              <p className="mt-2 mb-0 text-sm leading-6">{item.localized.summary[lang]}</p>
              <ul className="mt-2 mb-0 space-y-1 pl-5 text-xs leading-5 text-muted">
                {item.localized.bullets[lang].map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.selectedProjects}</h2>
          <div className="space-y-4">
            {selectedProjects.map((project) => (
              <article key={project.id} className="resume-entry">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="m-0 text-sm font-bold">{project.localized.title[lang]}</h3>
                  <div className="flex gap-3 text-[11px]">
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                        {t.resume.repository}
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
                        {t.resume.liveDemo}
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-1 mb-0 text-xs leading-5 text-muted">{project.localized.summary[lang]}</p>
                <p className="mt-1 mb-0 text-[10px] leading-5 text-muted">
                  <strong>{t.caseStudy.techStack}:</strong>{' '}
                  {project.localized.stack[lang].filter((item) => item !== 'Docker').join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.skills}</h2>
          <div className="space-y-2">
            {skillCategories.map((category) => {
              const skills = category.localized.skills[lang].filter((skill) => skill !== 'Docker')
              if (!skills.length) return null
              return (
                <p key={category.id} className="m-0 text-xs leading-5">
                  <strong>{category.localized.title[lang]} · {category.localized.proficiency[lang]}:</strong>{' '}
                  <span className="text-muted">{skills.join(', ')}</span>
                </p>
              )
            })}
          </div>
          <p className="mt-3 mb-0 text-xs leading-5">
            <strong>{t.resume.currentlyLearning}:</strong>{' '}
            <span className="text-muted">{profile.localized.positioning.learning[lang]}</span>
          </p>
        </section>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.education}</h2>
          <h3 className="m-0 text-sm font-bold">{profile.education.localized.degree[lang]}</h3>
          <p className="mt-1 mb-0 text-xs text-muted">{profile.education.localized.institution[lang]}</p>
          <p className="mt-1 mb-0 font-mono text-[10px] text-accent">{profile.education.localized.studyPeriod[lang]}</p>
        </section>

        <section className="resume-section border-b border-border py-5">
          <h2 className="resume-heading">{t.resume.certifications}</h2>
          <ul className="m-0 space-y-1 p-0 text-xs leading-5">
            {profile.certifications.map((certification) => (
              <li key={certification.name} className="list-none">
                <strong>{certification.localized.name[lang]}</strong>
                <span className="text-muted"> — {certification.localized.issuer[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="resume-section pt-5">
          <h2 className="resume-heading">{t.resume.community}</h2>
          {profile.community.map((membership) => (
            <p key={membership.name} className="m-0 text-xs leading-5">
              <strong>{membership.localized.name[lang]}</strong>
              <span className="text-muted"> · {membership.localized.status[lang]}</span>
            </p>
          ))}
        </section>
      </article>

      {previewOpen && (
        <ResumePdfModal availability={pdfAvailability} onClose={closePreview} />
      )}
    </main>
  )
}
