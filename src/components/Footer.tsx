const contacts = [
  ['Email', 'mailto:Romellyenyiboh@gmail.com'],
  ['GitHub', 'https://github.com/RYB-romell'],
  ['LinkedIn', 'https://www.linkedin.com/in/romell-yenyi-boh-88761a3a5'],
] as const

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="m-0 text-sm text-muted">
          <span className="font-semibold text-ink">Romell.dev</span>
          <span className="mx-2 text-border">/</span>
          <span className="font-mono">© 2026 Romell Yenyi Boh</span>
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {contacts.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noreferrer'}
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
