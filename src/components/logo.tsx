import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="vertexGrad"
          x1="8"
          y1="10"
          x2="32"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="#0B1120" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        stroke="url(#vertexGrad)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* Geometric V prism */}
      <path
        d="M10.5 13L20 29L29.5 13"
        stroke="url(#vertexGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 13L20 20.8L24.5 13"
        stroke="#F4F6FA"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.9"
      />
      <circle cx="20" cy="9.5" r="2" fill="#22D3EE" />
    </svg>
  );
}

export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Tecnología Vertex — Inicio"
    >
      <LogoMark className="transition-transform duration-300 group-hover:scale-105 group-hover:shadow-glow-cobalt" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[0.58rem] font-bold uppercase tracking-[0.24em]",
            tone === "light" ? "text-cyan-light/90" : "text-cobalt",
          )}
        >
          Tecnología
        </span>
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight",
            tone === "light" ? "text-porcelain-light" : "text-midnight",
          )}
        >
          Vertex
        </span>
      </span>
    </Link>
  );
}