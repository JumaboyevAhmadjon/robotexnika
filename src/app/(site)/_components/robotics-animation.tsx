type Variant = "compact" | "hero";

type Props = {
  size?: number;
  className?: string;
  variant?: Variant;
};

type GearSpec = {
  cx: number;
  cy: number;
  r: number;
  color: string;
  duration: number;
  reverse?: boolean;
  teeth?: number;
};

function Gear({ cx, cy, r, color, duration, reverse, teeth = 8 }: GearSpec) {
  const toothWidth = r * 0.36;
  const toothLength = r * 0.58;
  const holeR = r * 0.39;

  return (
    <g
      style={{
        transformOrigin: `${cx}px ${cy}px`,
        animation: `gear-spin ${duration}s linear infinite${reverse ? " reverse" : ""}`,
      }}
    >
      {Array.from({ length: teeth }).map((_, i) => (
        <rect
          key={i}
          x={cx - toothWidth / 2}
          y={cy - r - toothLength}
          width={toothWidth}
          height={toothLength}
          rx={toothWidth * 0.25}
          fill={color}
          transform={`rotate(${(360 / teeth) * i} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} fill={color} />
      <circle cx={cx} cy={cy} r={holeR} fill="var(--color-ink)" />
    </g>
  );
}

function OrbitParticle({
  centerX,
  centerY,
  radius,
  size,
  color,
  duration,
  reverse,
}: {
  centerX: number;
  centerY: number;
  radius: number;
  size: number;
  color: string;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <g
      style={{
        transformOrigin: `${centerX}px ${centerY}px`,
        animation: `gear-spin ${duration}s linear infinite${reverse ? " reverse" : ""}`,
      }}
    >
      <circle cx={centerX + radius} cy={centerY} r={size} fill={color} />
    </g>
  );
}

export function RoboticsAnimation({ size = 48, className = "", variant = "compact" }: Props) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 240 200"
        width={size}
        height={(size * 200) / 240}
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="robotics-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx={120}
          cy={100}
          r={70}
          fill="url(#robotics-glow)"
          style={{ transformOrigin: "120px 100px", animation: "glow-pulse 4s ease-in-out infinite" }}
        />

        <g stroke="var(--foreground)" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="6 6" fill="none">
          <path d="M86,100 H14" style={{ animation: "dash-flow 1.5s linear infinite" }} />
          <path d="M120,134 V190" style={{ animation: "dash-flow 1.5s linear infinite" }} />
          <path d="M150,76 L214,40" style={{ animation: "dash-flow 1.5s linear infinite" }} />
        </g>
        <g fill="var(--color-accent)">
          <circle cx={14} cy={100} r={4} style={{ animation: "signal-blink 2s ease-in-out infinite" }} />
          <circle cx={120} cy={190} r={4} style={{ animation: "signal-blink 2.4s ease-in-out infinite" }} />
          <circle cx={214} cy={40} r={4} style={{ animation: "signal-blink 1.8s ease-in-out infinite" }} />
        </g>

        <OrbitParticle centerX={120} centerY={100} radius={88} size={4} color="var(--color-accent)" duration={16} />
        <OrbitParticle
          centerX={120}
          centerY={100}
          radius={88}
          size={3}
          color="var(--color-brand-dark)"
          duration={22}
          reverse
        />

        <Gear cx={68} cy={145} r={22} color="var(--color-brand-dark)" duration={7} reverse teeth={8} />
        <Gear cx={168} cy={62} r={20} color="var(--color-accent)" duration={6} reverse teeth={8} />
        <Gear cx={120} cy={100} r={34} color="var(--color-brand)" duration={10} teeth={10} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <circle
        cx={86}
        cy={82}
        r={6}
        fill="var(--color-accent)"
        style={{ transformOrigin: "86px 82px", animation: "led-pulse 1.6s ease-in-out infinite" }}
      />
      <Gear cx={76} cy={28} r={14} color="var(--color-brand-dark)" duration={4} reverse teeth={6} />
      <Gear cx={42} cy={54} r={26} color="var(--color-brand)" duration={6} teeth={8} />
    </svg>
  );
}
