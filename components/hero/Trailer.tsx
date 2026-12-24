import styles from "./Trailer.module.css";

/** Side view of a 53 ft dry van at true proportions: one unit is one inch, nose at x = 0. */
export const TRAILER = { length: 636, height: 162, wheelRadius: 20 };

const AXLES = [536, 585];
const SEAMS = Array.from({ length: 12 }, (_, i) => 54 + i * 48);
const around = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;
    // Rounded, so the server and the browser print the same number.
    return { x: +(radius * Math.cos(angle)).toFixed(2), y: +(radius * Math.sin(angle)).toFixed(2) };
  });
const HOLES = around(5, 9.6);
const LUGS = around(10, 5.4);

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 142)`}>
      <circle r="20" className={styles.tyre} />
      <circle r="16.4" className={styles.sidewall} />
      {/* Turned by rollWheels as the trailer moves. */}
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
  );
}

type Props = {
  tone: "white" | "orange";
  /** Which way the nose points. The tractor is out of frame on that side. */
  nose: "left" | "right";
  className?: string;
  children: string;
};

/** A trailer with its line of the headline painted on the side. */
export function Trailer({ tone, nose, className = "", children, ...rest }: Props & { "data-hero"?: string }) {
  return (
    <span className={`${styles.trailer} ${styles[tone]} ${styles[nose]} ${className}`} {...rest}>
      <svg className={styles.drawing} viewBox={`0 0 ${TRAILER.length} ${TRAILER.height}`} aria-hidden="true">
        <g transform={nose === "right" ? `matrix(-1 0 0 1 ${TRAILER.length} 0)` : undefined}>
          {/* Running gear */}
          <path d="M6 118H630V122H6Z" className={styles.frame} />
          <path d="M28 122H50L46 127H32Z" className={styles.frame} />
          <path d="M112 146L146 121" className={styles.brace} />
          <path d="M103 118H111V147H103ZM98 147H116V150H98Z" className={styles.steel} />
          <path d="M107 130H96V137" className={styles.brace} />
          <path d="M152 121H474L464 149H166Z" className={styles.skirt} />
          <path d="M232 121V149M314 121V149M396 121V149" className={styles.skirtSeam} />
          <path d="M486 121H616V127H486Z" className={styles.steel} />
          <path d="M524 127H548L540 142H532ZM573 127H597L589 142H581Z" className={styles.frame} />
          <path d="M609 122H611.5V153H609Z" className={styles.steel} />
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
        <text x={nose === "left" ? 616 : 20} y="101" textAnchor={nose === "left" ? "end" : "start"} className={styles.size}>
          53′
        </text>
      </svg>
      <span className={styles.lettering}>{children}</span>
    </span>
  );
}
