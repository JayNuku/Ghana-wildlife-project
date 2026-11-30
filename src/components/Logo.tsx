export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#14532D" />
      <path
        d="M20 9c-6 5-8 11-6 17 1.5 4 4 5 6 5s4.5-1 6-5c2-6 0-12-6-17z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path d="M20 14v17" stroke="#D97706" strokeWidth="2" />
    </svg>
  );
}
