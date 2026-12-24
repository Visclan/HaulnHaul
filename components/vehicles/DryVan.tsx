import { RunningGear } from "./RunningGear";
import styles from "./vehicles.module.css";

/** 53 ft, in inches. */
export const VAN_LENGTH = 636;

const SEAMS = Array.from({ length: 12 }, (_, i) => 54 + i * 48);

/** Side view of a 53 ft dry van at true proportions: one unit is one inch, nose at x = 0, facing left. */
export function DryVan() {
  return (
    <>
      <path d="M6 118H630V122H6Z" className={styles.frame} />
      <path d="M152 121H440L430 149H166Z" className={styles.skirt} />
      <path d="M224 121V149M296 121V149M368 121V149" className={styles.skirtSeam} />
      <RunningGear />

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
    </>
  );
}
