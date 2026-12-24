import { HAUL_PATH, N_PATH } from "@/lib/glyphs";

/** Letter positions follow the font's own spacing at -0.045em tracking. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="80 -840 5685 851" role="img" aria-label="HaulnHaul" fill="currentColor">
      <path d={HAUL_PATH} />
      <path d={N_PATH} transform="translate(2534 -611)" fill="var(--c-orange)" />
      <path d={HAUL_PATH} transform="translate(3250 0)" />
    </svg>
  );
}
