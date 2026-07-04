export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
        style={{ animation: "aurora-drift 22s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/4 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl"
        style={{ animation: "aurora-drift 26s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute bottom-[-6rem] left-1/3 h-96 w-96 rounded-full bg-brand-dark/15 blur-3xl"
        style={{ animation: "aurora-drift 30s ease-in-out infinite" }}
      />
    </div>
  );
}
