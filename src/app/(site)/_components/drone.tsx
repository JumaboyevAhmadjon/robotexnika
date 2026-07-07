const PROPELLERS = [
  { cx: 12, cy: 13, duration: 0.35, reverse: false },
  { cx: 62, cy: 13, duration: 0.4, reverse: true },
  { cx: 12, cy: 49, duration: 0.4, reverse: true },
  { cx: 62, cy: 49, duration: 0.35, reverse: false },
];

export function Drone() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-4 right-4 -z-10 h-24 w-32 sm:bottom-8 sm:right-8 sm:h-56 sm:w-72"
    >
      <svg viewBox="0 0 75 60" className="h-full w-full" preserveAspectRatio="xMaxYMax meet">
        <defs>
          <radialGradient id="drone-body-grad" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="55%" stopColor="var(--color-brand)" />
            <stop offset="100%" stopColor="var(--color-brand-dark)" />
          </radialGradient>
          <linearGradient id="drone-blade-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5e7eb" />
            <stop offset="55%" stopColor="#9ca3af" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          <linearGradient id="drone-arm-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6b7280" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
        </defs>

        <ellipse
          cx={37}
          cy={54}
          rx={16}
          ry={4}
          fill="var(--color-ink)"
          style={{
            transformOrigin: "37px 54px",
            animation: "drone-shadow-pulse 2.4s ease-in-out infinite",
          }}
        />

        <g
          style={{
            transformOrigin: "37px 31px",
            animation: "drone-hover 2.4s ease-in-out infinite",
          }}
        >
          <line x1={28} y1={25} x2={12} y2={13} stroke="url(#drone-arm-grad)" strokeWidth={3} strokeLinecap="round" />
          <line x1={46} y1={25} x2={62} y2={13} stroke="url(#drone-arm-grad)" strokeWidth={3} strokeLinecap="round" />
          <line x1={28} y1={37} x2={12} y2={49} stroke="url(#drone-arm-grad)" strokeWidth={3} strokeLinecap="round" />
          <line x1={46} y1={37} x2={62} y2={49} stroke="url(#drone-arm-grad)" strokeWidth={3} strokeLinecap="round" />
          {/* Yorug'lik tushayotgan tomoni — yupqa och chiziq, silindrsimon hajm illyuziyasi uchun */}
          <line x1={28} y1={24} x2={12} y2={12} stroke="#9ca3af" strokeWidth={1} strokeLinecap="round" opacity={0.7} />
          <line x1={46} y1={24} x2={62} y2={12} stroke="#9ca3af" strokeWidth={1} strokeLinecap="round" opacity={0.7} />

          {PROPELLERS.map((p, i) => (
            <g
              key={i}
              style={{
                transformOrigin: `${p.cx}px ${p.cy}px`,
                animation: `gear-spin ${p.duration}s linear infinite${p.reverse ? " reverse" : ""}`,
              }}
            >
              <ellipse cx={p.cx} cy={p.cy} rx={11} ry={2.5} fill="url(#drone-blade-grad)" opacity={0.75} />
              <ellipse cx={p.cx} cy={p.cy} rx={2.5} ry={11} fill="url(#drone-blade-grad)" opacity={0.75} />
            </g>
          ))}

          <rect x={28} y={25} width={18} height={12} rx={4} fill="url(#drone-body-grad)" />
          <ellipse cx={33} cy={28} rx={4} ry={2} fill="white" opacity={0.5} />
        </g>
      </svg>
    </div>
  );
}
