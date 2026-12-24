import route from "@/components/route/route.module.css";
import { TopTruck } from "@/components/route/TopTruck";
import styles from "./Dispatch.module.css";

/**
 * One drawing per service, all seen from above like the route itself.
 * Parts marked data-draw are animated by Dispatch.tsx. The drawings rest in their final state.
 */

const PALLETS = Array.from({ length: 12 }, (_, i) => ({ x: (i % 4) * 116, y: Math.floor(i / 4) * 116 }));
const FOUND = 6;

function Pallet({ x, y, found }: { x: number; y: number; found?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={found ? styles.found : styles.pallet}
      data-draw={found ? "found" : "pallet"}
    >
      <rect width="92" height="92" rx="2" />
      <path d="M0 23H92M0 46H92M0 69H92M30 0V92M62 0V92" />
    </g>
  );
}

/** 01. A yard full of freight, and the one load that fits. */
export function Loads() {
  const { x, y } = PALLETS[FOUND];
  return (
    <svg viewBox="-14 -14 468 352" aria-hidden="true">
      {PALLETS.map((p, i) => (
        <Pallet key={i} {...p} />
      ))}
      <Pallet x={x} y={y} found />
      <g data-draw="finder">
        <path
          d="M-12 14V-12H14M78 -12H104V14M104 78V104H78M14 104H-12V78"
          transform={`translate(${x} ${y})`}
          className={styles.finder}
        />
      </g>
    </svg>
  );
}

/** 02. Pickup, delivery and the truck between them. */
export function Trip() {
  return (
    <svg viewBox="0 0 520 300" aria-hidden="true">
      <path d="M0 40H96V96H84V124H96V156H84V184H96V240H0Z" className={styles.building} />
      <path d="M520 40H424V96H436V124H424V156H436V184H424V240H520Z" className={styles.building} />
      <path d="M20 40V240M40 40V240M480 40V240M500 40V240" className={styles.roof} />
      <path d="M96 140H424" className={styles.lane} />
      <path d="M96 140H424" className={styles.laneDone} pathLength="100" data-draw="lane" />
      <circle cx="96" cy="140" r="11" className={styles.stop} />
      <circle cx="424" cy="140" r="11" className={styles.stop} data-draw="arrive" />
      <g data-draw="truck">
        <g transform="translate(318 140) scale(0.36)" className={route.whiteTruck}>
          <TopTruck />
        </g>
      </g>
      <text x="0" y="280" className={styles.label}>
        Pickup
      </text>
      <text x="520" y="280" textAnchor="end" className={styles.label}>
        Delivery
      </text>
    </svg>
  );
}

const BAYS = [0, 1, 2, 3, 4];

/** 03. Every truck in its place. */
export function Yard() {
  return (
    <svg viewBox="0 0 430 352" aria-hidden="true">
      <path
        d={BAYS.concat(5)
          .map((i) => `M${5 + i * 84} 0V340`)
          .join("")}
        className={styles.bay}
      />
      <path d="M0 340H430" className={styles.bay} />
      {BAYS.map((i) => (
        <g key={i} data-draw="parked">
          <g
            transform={`translate(${47 + i * 84} 112) rotate(-90) scale(0.55)`}
            className={i === 3 ? route.orangeTruck : route.greyTruck}
          >
            <TopTruck />
          </g>
        </g>
      ))}
    </svg>
  );
}
