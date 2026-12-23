import { useEffect, useState, type PointerEvent } from 'react'
import { useLanguage } from '../i18n/useLanguage'

const thoughts = {
  en: [
    'Understand the problem before choosing the tools.',
    'Build the smallest useful solution, then improve it.',
    'Stay curious. Verify the result.',
  ],
  fr: [
    'Comprendre le problème avant de choisir les outils.',
    'Construire une solution utile, puis l’améliorer.',
    'Rester curieux. Vérifier le résultat.',
  ],
} as const

export function InteractiveRobotCard() {
  const { lang } = useLanguage()
  const [thoughtIndex, setThoughtIndex] = useState(0)
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 })
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(media.matches)
    updatePreference()
    media.addEventListener('change', updatePreference)
    return () => media.removeEventListener('change', updatePreference)
  }, [])

  const trackPointer = (event: PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 4
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 3
    setEyePosition({ x, y })
  }

  const thoughtsForLanguage = thoughts[lang]

  return (
    <button
      type="button"
      onClick={() => setThoughtIndex((index) => (index + 1) % thoughtsForLanguage.length)}
      onPointerMove={trackPointer}
      onPointerLeave={() => setEyePosition({ x: 0, y: 0 })}
      className="group flex min-h-56 w-full flex-col items-center justify-center rounded-2xl border border-border bg-surface p-6 text-center transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={lang === 'en' ? 'Robot thought. Activate for another engineering note.' : 'Pensée du robot. Activer pour lire une autre note.'}
    >
      <svg
        viewBox="0 0 160 160"
        className="w-32 text-ink transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
        aria-hidden="true"
      >
        <path d="M80 26V15" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="80" cy="11" r="7" fill="var(--color-amber)" />
        <rect x="31" y="36" width="98" height="88" rx="20" fill="var(--color-card)" stroke="currentColor" strokeWidth="6" />
        <rect x="17" y="63" width="14" height="32" rx="7" fill="currentColor" />
        <rect x="129" y="63" width="14" height="32" rx="7" fill="currentColor" />
        <rect x="50" y="64" width="22" height="15" rx="7" fill="var(--color-accent)" />
        <rect x="88" y="64" width="22" height="15" rx="7" fill="var(--color-accent)" />
        <circle
          cx={61 + eyePosition.x}
          cy={71 + eyePosition.y}
          r="3"
          fill="var(--color-card)"
          className="transition-[cx,cy] duration-150 motion-reduce:transition-none"
        />
        <circle
          cx={99 + eyePosition.x}
          cy={71 + eyePosition.y}
          r="3"
          fill="var(--color-card)"
          className="transition-[cx,cy] duration-150 motion-reduce:transition-none"
        />
        <path d="M64 100H96" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <p className="mt-5 max-w-xs text-sm leading-6 text-muted" aria-live="polite">
        “{thoughtsForLanguage[thoughtIndex]}”
      </p>
      <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
        {lang === 'en' ? 'Tap for another note' : 'Cliquer pour une autre note'}
      </span>
    </button>
  )
}
