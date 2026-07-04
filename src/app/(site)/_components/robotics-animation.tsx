type Props = {
  size?: number;
  className?: string;
};

export function RoboticsAnimation({ size = 48, className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: "50px 50px",
          animation: "gear-spin 6s linear infinite",
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x="45"
            y="6"
            width="10"
            height="16"
            rx="2"
            fill="var(--color-brand)"
            transform={`rotate(${i * 45} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="28" fill="var(--color-brand)" />
        <circle cx="50" cy="50" r="11" fill="var(--color-ink)" />
      </g>
      <circle
        cx="78"
        cy="22"
        r="7"
        fill="var(--color-accent)"
        style={{
          transformOrigin: "78px 22px",
          animation: "led-pulse 1.6s ease-in-out infinite",
        }}
      />
    </svg>
  );
}
