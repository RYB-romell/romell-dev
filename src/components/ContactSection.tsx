import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'Website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="m-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
          Contact
        </p>
        <h2 className="mt-3 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s work together
        </h2>

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-lg border border-border bg-card p-5 sm:p-7">
            <p className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-muted">Availability</p>
            <p className="mt-3 mb-0 text-lg font-semibold">{profile.location}</p>
            <p className="mt-2 mb-0 text-sm text-muted">{profile.availability}</p>

            <div className="mt-7 border-t border-border pt-6">
              <p className="mb-3 font-mono text-xs text-muted">Email</p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex h-11 items-center rounded-md border border-border px-3 text-sm font-medium text-ink no-underline sm:flex-1"
                >
                  {profile.contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="h-11 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.contact.email}`}
                className="text-sm font-semibold text-muted no-underline hover:text-accent"
              >
                Email
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-muted no-underline hover:text-accent"
              >
                LinkedIn
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-muted no-underline hover:text-accent"
              >
                GitHub
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-border bg-card p-5 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-ink">
                Name
                <input
                  name="name"
                  type="text"
                  required
                  className="mt-2 h-11 w-full rounded-md border border-border bg-bg px-3 text-sm font-normal text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </label>
              <label className="text-sm font-semibold text-ink">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-2 h-11 w-full rounded-md border border-border bg-bg px-3 text-sm font-normal text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm font-semibold text-ink">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-y rounded-md border border-border bg-bg px-3 py-3 text-sm font-normal text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="m-0 max-w-sm text-xs leading-5 text-muted">
                This form opens your email app with a pre-filled message.
              </p>
              <button
                type="submit"
                className="h-11 rounded-md bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Send via Email
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
