export function HeaderRobot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <line
        x1={44}
        y1={46}
        x2={20}
        y2={28}
        stroke="currentColor"
        strokeWidth={8}
        strokeLinecap="round"
        style={{ transformOrigin: "44px 46px", animation: "wave-arm-left 2.2s ease-in-out infinite" }}
      />
      <line
        x1={76}
        y1={46}
        x2={100}
        y2={28}
        stroke="currentColor"
        strokeWidth={8}
        strokeLinecap="round"
        style={{ transformOrigin: "76px 46px", animation: "wave-arm-right 2.2s ease-in-out infinite" }}
      />
      <rect x={40} y={40} width={40} height={48} rx={12} fill="currentColor" />
      <circle cx={60} cy={64} r={4} fill="var(--color-brand)" style={{ animation: "led-pulse 1.6s ease-in-out infinite" }} />
      <circle cx={60} cy={24} r={13} fill="currentColor" />
      <rect x={51} y={19} width={18} height={6} rx={3} fill="var(--color-brand)" />
    </svg>
  );
}
