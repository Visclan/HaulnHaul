import styles from "./vehicles.module.css";

export const WHEEL_RADIUS = 20;
/** Every vehicle is drawn to stand on this line. */
export const ROAD = 162;

const around = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;
    // Rounded, so the server and the browser print the same number.
    return { x: +(radius * Math.cos(angle)).toFixed(2), y: +(radius * Math.sin(angle)).toFixed(2) };
  });
const HOLES = around(5, 9.6);
const LUGS = around(10, 5.4);

export function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${ROAD - WHEEL_RADIUS})`}>
      <circle r={WHEEL_RADIUS} className={styles.tyre} />
      <circle r="16.4" className={styles.sidewall} />
      {/* Turned by rollWheels as the vehicle moves. The outer group adds the small turn on hover. */}
      <g className={styles.nudge}>
        <g data-wheel>
          <circle r="12.6" className={styles.rim} />
          {HOLES.map((p) => (
            <circle key={`${p.x} ${p.y}`} cx={p.x} cy={p.y} r="1.9" className={styles.dark} />
          ))}
          <circle r="7.4" className={styles.dish} />
          {LUGS.map((p) => (
            <circle key={`${p.x} ${p.y}`} cx={p.x} cy={p.y} r="0.8" className={styles.rim} />
          ))}
          <circle r="3.2" className={styles.rim} />
        </g>
      </g>
    </g>
  );
}
