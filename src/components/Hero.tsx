import { ArrowRight, BriefcaseBusiness, Code2, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { RobotMark } from './RobotMark'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,.75fr)] lg:items-center">
      <div className="max-w-3xl">
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
            <MapPin size={13} className="text-accent" />
            {profile.location}
          </span>
          <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted">
            <span className="mr-2 size-1.5 rounded-full bg-amber" />
            Open to local &amp; remote
          </span>
        </div>

        <h1 className="m-0 text-[clamp(2.75rem,8vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.055em] text-ink">
          Romell Yenyi Boh
        </h1>
        <p className="mt-5 text-xl font-semibold leading-8 text-accent sm:text-2xl">
          Software engineering &amp; full-stack development
          <br className="hidden sm:block" /> with a focus on applied AI.
        </p>

        <div className="mt-7 max-w-2xl space-y-3 text-base leading-7 text-muted sm:text-lg">
          <p className="m-0">
            I start by understanding the problem, the users, and the technical constraints.
          </p>
          <p className="m-0">
            Then I build clear, practical solutions with a growing interest in intelligent systems.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            View Projects
            <ArrowRight size={17} />
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-md border border-border bg-card px-5 text-sm font-semibold text-ink no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-7 flex items-center gap-2">
          {[
            { label: 'GitHub', href: profile.contact.github, icon: Code2 },
            { label: 'LinkedIn', href: profile.contact.linkedin, icon: BriefcaseBusiness },
            { label: 'Email', href: `mailto:${profile.contact.email}`, icon: Mail },
          ].map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noreferrer'}
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-muted no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={label}
              title={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <aside
        className="rounded-lg border border-border bg-card p-5 shadow-[0_20px_60px_rgba(73,48,39,0.06)] sm:p-6"
        aria-label="Focus and direction"
      >
        <div className="flex items-start justify-between border-b border-border pb-5">
          <div>
            <p className="m-0 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Focus &amp; Direction
            </p>
            <p className="mt-2 mb-0 text-sm font-semibold text-ink">Three connected areas</p>
          </div>
          <div className="rounded-md border border-border bg-surface p-2">
            <RobotMark />
          </div>
        </div>

        <ol className="m-0 mt-2 list-none p-0">
          {[
            ['Primary', 'Full-Stack Engineering'],
            ['Secondary', 'Applied AI & Data'],
            ['Learning', 'Cloud & DevOps'],
          ].map(([label, value], index) => (
            <li
              key={label}
              className="grid grid-cols-[auto_1fr] gap-4 border-b border-border py-4 last:border-b-0"
            >
              <span className="font-mono text-xs text-accent">
                0{index + 1}
              </span>
              <div>
                <p className="m-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {label}
                </p>
                <p className="mt-1 mb-0 text-sm font-semibold text-ink">{value}</p>
              </div>
            </li>
          ))}
        </ol>
      </aside>
    </section>
  )
}
