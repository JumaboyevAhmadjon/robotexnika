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
      className="pointer-events-none fixed bottom-0 left-0 -z-10 h-24 w-32 sm:h-56 sm:w-72"
    >
      <svg viewBox="0 0 75 60" className="h-full w-full" preserveAspectRatio="xMinYMax meet">
        <g
          style={{
            transformOrigin: "37px 31px",
            animation: "drone-hover 2.4s ease-in-out infinite",
          }}
        >
          <line x1={28} y1={25} x2={12} y2={13} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={46} y1={25} x2={62} y2={13} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={28} y1={37} x2={12} y2={49} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />
          <line x1={46} y1={37} x2={62} y2={49} stroke="var(--color-ink)" strokeWidth={3} strokeLinecap="round" />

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

          <rect x={28} y={25} width={18} height={12} rx={4} fill="var(--color-brand)" />
        </g>
      </svg>
    </div>
  );
}
