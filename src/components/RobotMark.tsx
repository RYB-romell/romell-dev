type RobotMarkProps = {
  className?: string
}

export function RobotMark({ className = '' }: RobotMarkProps) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="8"
        width="18"
        height="17"
        rx="3"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      <rect x="2" y="13" width="5" height="7" rx="2" fill="var(--color-ink)" />
      <rect x="25" y="13" width="5" height="7" rx="2" fill="var(--color-ink)" />
      <rect x="11" y="13" width="3" height="3" rx="0.75" fill="var(--color-accent)" />
      <rect x="18" y="13" width="3" height="3" rx="0.75" fill="var(--color-accent)" />
      <path
        d="M13 20H19"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M16 8V4" stroke="var(--color-ink)" strokeWidth="1.5" />
      <circle cx="16" cy="2.75" r="1.75" fill="var(--color-amber)" />
    </svg>
  )
}
