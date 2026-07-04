const PROPELLERS = [
  { cx: 72, cy: 8, duration: 0.35, reverse: false },
  { cx: 122, cy: 8, duration: 0.4, reverse: true },
  { cx: 72, cy: 44, duration: 0.4, reverse: true },
  { cx: 122, cy: 44, duration: 0.35, reverse: false },
];

export function RobotDrone() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 z-40 h-20 w-14 opacity-90 sm:h-64 sm:w-44 sm:opacity-100"
    >
      <svg
        viewBox="0 0 160 245"
        className="h-full w-full"
        preserveAspectRatio="xMinYMax meet"
      >
        {/* Humanoid robot (statik) */}
        <g>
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
        </g>

        {/* Dron (animatsiyali) */}
        <g style={{ transformOrigin: "97px 26px", animation: "drone-hover 2.4s ease-in-out infinite" }}>
          <line x1={88} y1={20} x2={72} y2={8} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={106} y1={20} x2={122} y2={8} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={88} y1={32} x2={72} y2={44} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={106} y1={32} x2={122} y2={44} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />

          {PROPELLERS.map((p, i) => (
            <g
              key={i}
              style={{
                transformOrigin: `${p.cx}px ${p.cy}px`,
                animation: `gear-spin ${p.duration}s linear infinite${p.reverse ? " reverse" : ""}`,
              }}
            >
              <ellipse cx={p.cx} cy={p.cy} rx={11} ry={2.5} fill="var(--color-ink)" opacity={0.6} />
              <ellipse cx={p.cx} cy={p.cy} rx={2.5} ry={11} fill="var(--color-ink)" opacity={0.6} />
            </g>
          ))}

          <rect x={88} y={20} width={18} height={12} rx={4} fill="var(--color-brand)" />
        </g>
      </svg>
    </div>
  );
}
