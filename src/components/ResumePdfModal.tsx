import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import { RESUME_PDF_PATH, type ResumePdfAvailability } from '../hooks/useResumePdfAvailability'

type ResumePdfModalProps = {
  availability: ResumePdfAvailability
  onClose: () => void
}

export function ResumePdfModal({ availability, onClose }: ResumePdfModalProps) {
  const { t } = useLanguage()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-pdf-modal-title"
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-card text-ink shadow-2xl"
      >
        <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
          <h2 id="resume-pdf-modal-title" className="m-0 text-base font-bold sm:text-lg">
            {t.resume.modalTitle}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.resume.closePreview}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto p-4 sm:p-6">
          {availability === 'available' ? (
            <>
              <iframe
                src={RESUME_PDF_PATH}
                title="Romell Yenyi Boh CV PDF"
                className="h-[58vh] min-h-72 w-full rounded-md border border-border bg-white sm:h-[68vh]"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="m-0 max-w-2xl text-sm leading-6 text-muted">{t.resume.inlineHint}</p>
                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t.resume.openInNewTab}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <p className="max-w-xl text-sm leading-7 text-muted" role="status">
                {availability === 'checking'
                  ? t.resume.checkingPdf
                  : availability === 'error'
                    ? t.resume.checkFailed
                    : t.resume.missingPdf}
              </p>
              {availability !== 'checking' && (
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="mt-3 inline-flex min-h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-white no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  {t.resume.requestPdf}
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
