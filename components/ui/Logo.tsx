import Link from "next/link";
import PackwaysLogoIcon from "./PackwaysLogoIcon";

interface LogoProps {
  className?: string;
  light?: boolean;
  showTagline?: boolean;
}

export default function Logo({
  className = "",
  light = false,
  showTagline = true,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={`group flex shrink-0 items-center gap-3 ${className}`}
      aria-label="Packways India Pvt. Ltd. - Home"
    >
      <PackwaysLogoIcon size={44} className="shrink-0" />
      <div className="flex flex-col leading-tight">
        <span
          className={`text-base font-extrabold uppercase tracking-tight sm:text-lg ${
            light ? "text-white" : "text-navy-950"
          }`}
        >
          Packways
        </span>
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.14em] sm:text-[10px] ${
            light ? "text-orange-400" : "text-orange-500"
          }`}
        >
          India Pvt. Ltd.
        </span>
        {showTagline && (
          <div className="mt-1 hidden items-center gap-1.5 sm:flex">
            <span
              className={`h-px w-3 ${light ? "bg-white/40" : "bg-orange-300"}`}
            />
            <span
              className={`text-[7px] font-medium uppercase tracking-[0.08em] ${
                light ? "text-navy-300" : "text-navy-500"
              }`}
            >
              Your Needs Our Responsibility
            </span>
            <span
              className={`h-px w-3 ${light ? "bg-white/40" : "bg-orange-300"}`}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
