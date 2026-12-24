import { HAUL_PATH, N_PATH } from "@/lib/glyphs";
import { Tractor } from "./Tractor";
import styles from "./Trailer.module.css";
import { Wheel } from "./Wheel";

/** Side view of a 53 ft dry van at true proportions: one unit is one inch, nose at x = 0. */
export const TRAILER = { length: 636, height: 162 };

const AXLES = [500, 549];
const SEAMS = Array.from({ length: 12 }, (_, i) => 54 + i * 48);
type Props = {
  tone: "white" | "orange";
  /** Which way the truck faces. */
  nose: "left" | "right";
  className?: string;
  children: string;
};

/** A truck and trailer with a line of the headline painted on the side. The box is the trailer; the truck reaches out ahead of it. */
export function Trailer({ tone, nose, className = "", children, ...rest }: Props & { "data-hero"?: string }) {
  return (
    <span className={`${styles.trailer} ${styles[tone]} ${styles[nose]} ${className}`} {...rest}>
      <svg className={styles.drawing} data-mirrored={nose === "right"} viewBox={`0 0 ${TRAILER.length} ${TRAILER.height}`} aria-hidden="true">
        <g transform={nose === "right" ? `matrix(-1 0 0 1 ${TRAILER.length} 0)` : undefined}>
          <Tractor />

          {/* Running gear */}
          <path d="M6 118H630V122H6Z" className={styles.frame} />
          <path d="M112 146L146 121" className={styles.brace} />
          <path d="M103 118H111V147H103ZM98 147H116V150H98Z" className={styles.steel} />
          <path d="M107 130H96V137" className={styles.brace} />
          <path d="M152 121H440L430 149H166Z" className={styles.skirt} />
          <path d="M224 121V149M296 121V149M368 121V149" className={styles.skirtSeam} />
          <path d="M452 121H616V127H452Z" className={styles.steel} />
          <path d="M488 127H512L504 142H496ZM537 127H561L553 142H545Z" className={styles.frame} />
          <path d="M574 122H576.5V153H574Z" className={styles.steel} />
          <path d="M625 118H630V143H625Z" className={styles.steel} />
          <path d="M620 141H636V146H620Z" className={styles.tapeBase} />
          {AXLES.map((x) => (
            <Wheel key={x} x={x} />
          ))}

          {/* Box */}
          <rect width="636" height="118" rx="1.5" className={styles.box} />
          <path d={SEAMS.map((x) => `M${x} 4V110`).join("")} className={styles.seam} />
          <path d={SEAMS.map((x) => `M${x + 1.8} 9V108`).join("")} className={styles.rivets} />
          <path d="M9 7H624M9 107.5H624" className={styles.rivets} />
          <path d="M0 1.5Q0 0 1.5 0H634.5Q636 0 636 1.5V4H0Z" className={styles.rail} />
          <path d="M0 110H636V118H0Z" className={styles.rail} />
          <path d="M0 4H5V110H0ZM626 4H636V110H626Z" className={styles.rail} />
          <path d="M626 4V110M5 4V110" className={styles.seam} />
          <path d="M632 14h4v7h-4zM632 37h4v7h-4zM632 60h4v7h-4zM632 83h4v7h-4z" className={styles.steel} />
          {/* Reflective tape and marker lights */}
          <path d="M12 114H622" className={styles.tapeBand} />
          <path d="M12 114H622" className={styles.tapeMarks} />
          <path d="M8 8.5h6v3h-6zM616 8.5h6v3h-6z" className={styles.light} />
        </g>
        {/* Outside the mirrored group, so it always reads the right way round. */}
        <g transform={`translate(${nose === "left" ? -97 : TRAILER.length + 41} 86) scale(0.0098)`} className={styles.brand}>
          <path d={HAUL_PATH} />
          <path d={N_PATH} transform="translate(2534 -611)" className={styles.brandN} />
          <path d={HAUL_PATH} transform="translate(3250 0)" />
        </g>
        <text x={nose === "left" ? 616 : 20} y="101" textAnchor={nose === "left" ? "end" : "start"} className={styles.size}>
          53′
        </text>
      </svg>
      <span className={styles.lettering}>{children}</span>
    </span>
  );
}
