export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="RoboIndex logo"
      className="shrink-0"
    >
      <rect x="4" y="4" width="56" height="56" rx="13" fill="#1C2321" />
      <line x1="32" y1="10" x2="32" y2="16" stroke="#FAFAF8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="9" r="3" fill="#E4572E" />
      <rect x="16" y="17" width="32" height="25" rx="6" fill="none" stroke="#FAFAF8" strokeWidth="3" />
      <rect x="23.5" y="25" width="5" height="6" rx="1.5" fill="#E4572E" />
      <rect x="35.5" y="25" width="5" height="6" rx="1.5" fill="#E4572E" />
      <rect x="22" y="49" width="4.5" height="7" rx="1" fill="#FAFAF8" />
      <rect x="29.75" y="45" width="4.5" height="11" rx="1" fill="#E4572E" />
      <rect x="37.5" y="47" width="4.5" height="9" rx="1" fill="#FAFAF8" />
    </svg>
  );
}
