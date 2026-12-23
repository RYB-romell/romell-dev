import { useState } from 'react'
import { ArrowDownRight, ArrowRight, BriefcaseBusiness, Code2, Command, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import { InteractiveRobotCard } from './InteractiveRobotCard'
import { RobotMark } from './RobotMark'

type HeroBentoProps = {
  onOpenCommandPalette: () => void
}

export function HeroBento({ onOpenCommandPalette }: HeroBentoProps) {
  const { lang, t } = useLanguage()
  const [portraitFailed, setPortraitFailed] = useState(false)

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-7 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-9 lg:col-span-7 lg:p-12">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-surface/70 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <p className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border bg-surface px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:text-xs">
              <MapPin size={13} className="text-accent" aria-hidden="true" />
              {profile.localized.location[lang]}
              <span className="text-border">·</span>
              {lang === 'en' ? 'Open to roles' : 'Ouvert aux opportunités'}
            </p>
            <h1 className="mt-7 max-w-3xl text-[clamp(2.6rem,8vw,5.6rem)] font-bold leading-[0.96] tracking-[-0.06em] text-ink">
              {profile.name}
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-semibold leading-8 text-accent sm:text-2xl">
              {t.hero.headline}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {t.hero.introduction} {t.hero.approach}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                {t.hero.exploreProjects}
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold text-ink no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t.navigation.contact}
                <ArrowDownRight size={16} />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {[
                { name: 'GitHub', href: profile.contact.github, Icon: Code2 },
                { name: 'LinkedIn', href: profile.contact.linkedin, Icon: BriefcaseBusiness },
                { name: 'Email', href: `mailto:${profile.contact.email}`, Icon: Mail },
              ].map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel={name === 'Email' ? undefined : 'noreferrer'}
                  aria-label={name}
                  title={name}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon size={17} />
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="ml-1 inline-flex h-10 items-center gap-2 rounded-xl px-2 text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={t.commandPalette.open}
              >
                <Command size={14} />
                <span className="font-mono text-[10px]">{t.commandPalette.shortcut}</span>
              </button>
            </div>
          </div>
        </div>

        <aside className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-5 sm:p-7 lg:col-span-5">
          <div className="absolute inset-x-5 top-5 h-2/3 overflow-hidden rounded-2xl bg-card sm:inset-x-7 sm:top-7">
            {!portraitFailed ? (
              <img
                src={profile.photoUrl}
                alt={lang === 'en' ? `Portrait of ${profile.name}` : `Portrait de ${profile.name}`}
                className="h-full w-full object-cover object-center"
                onError={() => setPortraitFailed(true)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-card text-center">
                <div className="flex size-28 items-center justify-center rounded-full border border-border bg-surface">
                  <RobotMark className="size-16" />
                </div>
                <span className="font-mono text-3xl font-semibold tracking-[0.12em] text-accent">RYB</span>
              </div>
            )}
          </div>
          <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-3 pt-[240px] sm:pt-[270px]">
            <div className="rounded-xl border border-border bg-card/95 px-4 py-3 backdrop-blur-sm">
              <p className="m-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {t.sections.education}
              </p>
              <p className="mt-1 mb-0 text-xs font-semibold text-ink sm:text-sm">
                B.Tech Computer Eng. · 2023–2026
              </p>
            </div>
            <span className="rounded-full border border-border bg-card px-3 py-2 font-mono text-[10px] text-muted">
              {lang === 'en' ? 'Based in Cameroon' : 'Basé au Cameroun'}
            </span>
          </div>
        </aside>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <InteractiveRobotCard />
        <article className="flex min-h-56 flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="m-0 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                {t.sections.nowAndNext}
              </p>
              <h2 className="mt-2 mb-0 text-xl font-semibold tracking-tight text-ink">
                {t.nowAndNext.title}
              </h2>
            </div>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10px] text-muted">
              {lang === 'en' ? 'Learning in public' : 'Apprentissage continu'}
            </span>
          </div>
          <ul className="mt-5 mb-0 grid gap-3 pl-5 text-sm leading-6 text-muted">
            {profile.nowAndNext.map((item, index) => (
              <li key={item.en} className="marker:text-accent">
                {index === 0 ? t.nowAndNext.cloud : index === 1 ? t.nowAndNext.ai : t.nowAndNext.opportunities}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
