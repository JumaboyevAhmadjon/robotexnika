const STAR_COUNT = 50;

const STARS = Array.from({ length: STAR_COUNT }, (_, i) => {
  const seed = i * 137.508;
  return {
    top: (Math.sin(seed) * 0.5 + 0.5) * 100,
    left: (Math.cos(seed * 1.3) * 0.5 + 0.5) * 100,
    size: 1 + (i % 3),
    duration: 2 + (i % 5),
    delay: (i % 7) * 0.4,
  };
});

export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {STARS.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: star.size,
            height: star.size,
            animation: `star-twinkle ${star.duration}s ease-in-out infinite`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      <div
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-space-purple/25 blur-3xl"
        style={{ animation: "nebula-drift 22s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/4 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-3xl"
        style={{ animation: "nebula-drift 26s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-[-6rem] left-1/3 h-96 w-96 rounded-full bg-space-blue/20 blur-3xl"
        style={{ animation: "nebula-drift 30s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/2 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        style={{ animation: "nebula-drift 24s ease-in-out infinite reverse" }}
      />
    </div>
  );
}
