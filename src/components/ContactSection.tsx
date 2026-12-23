import { useState, type FormEvent } from 'react'
import { BriefcaseBusiness, Code2, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

export function ContactSection() {
  const { lang, t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopyStatus(t.contact.copied)
    } catch {
      setCopyStatus(t.contact.copyFailed)
    }
    window.setTimeout(() => setCopyStatus(''), 2500)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const subject = encodeURIComponent(`${t.contact.subject} ${name || profile.name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-7 sm:py-20">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {t.navigation.contact}
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
          {t.contact.title}
        </h2>

        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
            <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {t.contact.availability}
            </p>
            <p className="mt-3 mb-0 text-lg font-semibold text-ink">{profile.localized.location[lang]}</p>
            <p className="mt-2 mb-0 text-sm leading-6 text-muted">{profile.localized.availability[lang]}</p>
            <div className="mt-7 flex flex-col gap-2 sm:flex-row">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex h-11 min-w-0 flex-1 items-center rounded-xl border border-border bg-card px-3 text-sm font-medium text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail size={15} className="mr-2 shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate">{profile.contact.email}</span>
              </a>
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="h-11 shrink-0 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {copyStatus === t.contact.copied ? t.buttons.copied : t.buttons.copyEmail}
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-muted">
              {copyStatus}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: 'GitHub', href: profile.contact.github, Icon: Code2 },
                { label: 'LinkedIn', href: profile.contact.linkedin, Icon: BriefcaseBusiness },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-muted no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-ink">
                {t.contact.name}
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="mt-2 h-11 w-full rounded-xl border border-border bg-bg px-3 text-sm font-normal text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </label>
              <label className="text-sm font-semibold text-ink">
                {t.contact.email}
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="mt-2 h-11 w-full rounded-xl border border-border bg-bg px-3 text-sm font-normal text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-semibold text-ink">
              {t.contact.message}
              <textarea
                name="message"
                rows={5}
                required
                className="mt-2 w-full resize-y rounded-xl border border-border bg-bg px-3 py-3 text-sm font-normal text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 text-xs leading-5 text-muted">{t.contact.helper}</p>
              <button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {t.contact.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
