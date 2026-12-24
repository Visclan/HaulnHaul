import styles from "./vehicles.module.css";
import { Wheel } from "./Wheel";

/** How far the bumper stands ahead of the trailer's nose, in inches. */
export const TRACTOR_REACH = 236;

/**
 * A conventional sleeper truck in the trailer's units, facing left and coupled at x = 0.
 * Its drive axles sit under the nose of the trailer.
 */
export function Tractor() {
  return (
    <g>
      {/* Frame and drive axles */}
      <path d="M-206 122H92V130H-206Z" className={styles.frame} />
      <path d="M16 118H56L50 124H22Z" className={styles.steel} />
      <path d="M85 124H87.5V154H85Z" className={styles.steel} />
      <Wheel x={11} />
      <Wheel x={61} />

      {/* Panel that closes the gap to the trailer */}
      <path d="M-38 10H-16V112H-38Z" className={styles.rail} />

      {/* Cab, sleeper and hood */}
      <path
        d="M-34 122V9Q-34 3 -40 3H-72C-100 3 -118 13 -130 31L-138 41L-163 71C-186 73 -209 77 -220 87Q-229 96 -231 116V138H-209V142A25 25 0 0 1 -159 142V150H-40Q-34 150 -34 144Z"
        className={styles.box}
      />
      {/* Shade under the body line */}
      <path d="M-156 118H-34V144Q-34 150 -40 150H-156Z" className={styles.rail} />
      <path d="M-146 126H-124V129H-146ZM-146 138H-124V141H-146Z" className={styles.dark} />
      <path d="M-110 118V150M-72 118V150" className={styles.panel} />

      {/* Glass */}
      <path d="M-137.5 43.5L-160.5 71H-155L-133.5 45Z" className={styles.glass} />
      <path d="M-131 46H-110Q-108 46 -108 48V72H-150Z" className={styles.glass} />
      <path d="M-124 46H-118L-138 72H-144Z" className={styles.glint} />
      <rect x="-86" y="45" width="30" height="17" rx="3" className={styles.glass} />
      <path d="M-71 45H-65L-76 62H-82Z" className={styles.glint} />

      {/* Panel lines, door and handle */}
      <path d="M-104 14V118M-153 73V118H-104M-130 31H-104M-34 34H-104" className={styles.panel} />
      <path d="M-118 82H-109V85H-118Z" className={styles.dark} />
      <path d="M-198 80L-160 77" className={styles.panel} />

      {/* Mirror */}
      <path d="M-153 50H-146" className={styles.brace} />
      <rect x="-160" y="46" width="7.5" height="24" rx="2.5" className={styles.dark} />
      <rect x="-160" y="46" width="7.5" height="24" rx="2.5" className={styles.mirrorEdge} />

      {/* Front end */}
      <path d="M-224.4 92.8Q-229.8 101 -231 118H-227Q-226 103 -221.5 95Z" className={styles.dark} />
      <path d="M-219 90L-206 87Q-205 97 -211 102L-221 104Z" className={styles.lamp} />
      <path d="M-236 122Q-236 118 -232 118H-211Q-213 128 -211 146H-226Q-236 146 -236 136Z" className={styles.steel} />
      <path d="M-233 128H-216V132H-233Z" className={styles.dark} />
      <path d="M-104 8h5v2.5h-5zM-88 4.5h5v2.5h-5z" className={styles.light} />

      {/* Steer axle */}
      <path d="M-209 144V142A25 25 0 0 1 -159 142V144Z" className={styles.dark} />
      <Wheel x={-184} />
    </g>
  );
}
