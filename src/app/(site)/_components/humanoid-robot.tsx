export function HumanoidRobot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 105 245" className={className} aria-hidden="true">
      <path
        d="M50,188 L44,235"
        stroke="var(--color-ink)"
        strokeWidth={13}
        strokeLinecap="round"
      />
      <path
        d="M70,188 L76,235"
        stroke="var(--color-ink)"
        strokeWidth={13}
        strokeLinecap="round"
      />
      <path
        d="M42,140 L28,185"
        stroke="var(--color-ink)"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <path
        d="M78,140 L95,55"
        stroke="var(--color-ink)"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <circle cx={95} cy={50} r={8} fill="var(--color-ink)" />
      <rect x={38} y={130} width={44} height={60} rx={12} fill="var(--color-ink)" />
      <circle cx={60} cy={155} r={5} fill="var(--color-accent)" />
      <circle cx={60} cy={105} r={20} fill="var(--color-ink)" />
      <rect x={47} y={98} width={26} height={9} rx={4.5} fill="var(--color-brand)" />
    </svg>
  );
}
