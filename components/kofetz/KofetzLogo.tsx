import { cn } from "@/lib/utils";

/** The DotCome dot, turned into a speech bubble. */
export function KofetzMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <defs>
        <linearGradient id="kofetz-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.55" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#F0ABFC" />
        </linearGradient>
      </defs>
      <path
        fill="url(#kofetz-mark)"
        d="M24 3a21 21 0 1 1-11.9 38.3L2 47l3.4-11.3A21 21 0 0 1 24 3z"
      />
    </svg>
  );
}

export default function KofetzLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="קופץ"
      className={cn("inline-flex w-fit items-end gap-[0.1em] font-display font-black leading-[0.9] tracking-tight", className)}
    >
      <span aria-hidden>קופץ</span>
      <KofetzMark className="mb-[0.06em] h-[0.38em] w-[0.38em]" />
    </span>
  );
}
