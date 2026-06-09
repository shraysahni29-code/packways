interface PackwaysLogoIconProps {
  className?: string;
  size?: number;
}

export default function PackwaysLogoIcon({
  className = "",
  size = 48,
}: PackwaysLogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 8C10 5.79086 11.7909 4 14 4H26C33.732 4 40 10.268 40 18V20C40 27.732 33.732 34 26 34H20V48H14C11.7909 48 10 46.2091 10 44V8Z"
        fill="#f97316"
      />
      <path
        d="M20 12H26C31.5228 12 36 16.4772 36 22V24C36 29.5228 31.5228 34 26 34H20V12Z"
        fill="white"
      />
      <path
        d="M20 12H26C31.5228 12 36 16.4772 36 22V24C36 29.5228 31.5228 34 26 34H20V12Z"
        fill="#f97316"
        fillOpacity="0.2"
      />
      <circle cx="30" cy="10" r="4" fill="#f97316" />
      <rect x="28" y="14" width="4" height="14" rx="1" fill="#f97316" />
    </svg>
  );
}
