type IconProps = { className?: string };

export function HomeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 11.5L12 4l8 7.5"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 10v9h12v-9"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 19v-5h4v5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PackagesIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M4 7.5l8 4.5 8-4.5" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      <path d="M12 12v9" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export function RocketIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c3 2 4.5 5.5 4.5 9.5 0 2.5-1 5-1.8 6.3l-2.7 1.7-2.7-1.7C8.5 16.5 7.5 14 7.5 11.5 7.5 7.5 9 4 12 2z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle cx={12} cy={10} r={2} stroke="currentColor" strokeWidth={2} />
      <path d="M7.5 13c-2 0.5-3 2-3 5 2-1 3.5-1.5 4.3-3" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 13c2 0.5 3 2 3 5-2-1-3.5-1.5-4.3-3" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10.5 19.5l1.5 2 1.5-2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SchoolIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M2 9l10-4.5L22 9l-10 4.5L2 9z" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      <path d="M6 11v4.5c0 1.5 2.7 3 6 3s6-1.5 6-3V11" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 9v6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export function ProfileIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx={12} cy={8.5} r={4} stroke="currentColor" strokeWidth={2} />
      <circle cx={12} cy={7.5} r={1.4} fill="currentColor" opacity={0.6} />
      <path
        d="M4.5 20c0.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
