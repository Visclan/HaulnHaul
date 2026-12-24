import { HAUL_PATH, N_PATH } from "@/lib/glyphs";
import styles from "./vehicles.module.css";

/** The wordmark as paint on a vehicle. Keep it outside mirrored groups. */
export function Brand({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${(width / 5685).toFixed(5)})`} className={styles.brand}>
      <path d={HAUL_PATH} />
      <path d={N_PATH} transform="translate(2534 -611)" className={styles.brandN} />
      <path d={HAUL_PATH} transform="translate(3250 0)" />
    </g>
  );
}
