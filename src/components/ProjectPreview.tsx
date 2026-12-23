import { useEffect, useState } from 'react'
import type { Project } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'

type ProjectPreviewProps = {
  project: Project
  className?: string
}

export function ProjectPreview({ project, className = '' }: ProjectPreviewProps) {
  const { lang, t } = useLanguage()
  const [imageFailed, setImageFailed] = useState(false)
  useEffect(() => {
    // A failed image belongs only to the URL that failed; a new URL gets a fresh attempt.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImageFailed(false)
  }, [project.screenshotUrl])
  const showImage = Boolean(project.screenshotUrl) && !imageFailed
  const caption = project.screenshotCaption?.[lang]

  return (
    <figure className={`m-0 aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface ${className}`}>
      {showImage ? (
        <img
          src={project.screenshotUrl}
          alt={caption || `${project.localized.title[lang]} — ${t.caseStudy.screenshot}`}
          className="block h-full w-full object-cover"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className="flex h-full min-h-44 flex-col justify-between overflow-hidden p-4 sm:p-5"
          role="img"
          aria-label={`${project.localized.title[lang]}: ${t.caseStudy.architecture}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {t.caseStudy.architecture}
            </span>
            <span className="size-2 rounded-full bg-amber" />
          </div>
          {project.architectureFlow.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {project.architectureFlow.map((step, index) => (
                <div key={`${project.id}-${step}`} className="flex items-center gap-2">
                  <span className="rounded-lg border border-border bg-card px-3 py-2 font-mono text-[10px] text-ink shadow-sm sm:text-xs">
                    {step}
                  </span>
                  {index < project.architectureFlow.length - 1 && (
                    <span aria-hidden="true" className="text-accent">→</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="m-0 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted">
              {lang === 'en' ? 'Project details are being prepared.' : 'Les détails du projet sont en préparation.'}
            </p>
          )}
          <p className="m-0 font-mono text-[10px] text-muted">ROMELL.DEV / {project.slug.toUpperCase()}</p>
        </div>
      )}
      {caption && (
        <figcaption className="border-t border-border px-4 py-2 font-mono text-xs text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
