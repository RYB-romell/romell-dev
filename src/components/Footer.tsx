import { useLanguage } from '../i18n/useLanguage'
import { profile } from '../data/profile'

export function Footer() {
  const { t } = useLanguage()
  const contacts = [
    [t.contact.email, `mailto:${profile.contact.email}`],
    ['GitHub', profile.contact.github],
    ['LinkedIn', profile.contact.linkedin],
  ] as const

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="m-0 text-sm text-muted">
          <span className="font-semibold text-ink">{profile.brand}</span>
          <span className="mx-2 text-border">/</span>
          <span className="font-mono">{t.footer.copyright}</span>
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {contacts.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
              className="text-sm font-medium text-muted no-underline transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
