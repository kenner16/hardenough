type BrandMarkProps = {
  size?: number;
  className?: string;
};

export function BrandMark({ size = 28, className }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="7" fill="var(--accent)" />
      <path
        d="M5 24.5h22"
        stroke="#99f6e4"
        strokeOpacity=".55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M5.5 24.5C11 24.5 11.5 8 16 8C20.5 8 21 24.5 26.5 24.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="20.9"
        cy="16.25"
        r="2.3"
        fill="#99f6e4"
        stroke="var(--accent)"
        strokeWidth="1.2"
      />
    </svg>
  );
}
