import styles from "./route.module.css";
import { TopTractor, TopTrailer } from "./TopTruck";

/** The road itself. Lies under the content and fills its positioned parent. createRoad lays it. */
export function RoadMap() {
  return (
    <svg className={styles.map} aria-hidden="true">
      <path className={styles.road} data-road="ahead" />
      <path className={styles.route} data-road="route" />
      <path className={styles.centre} data-road="centre" />
    </svg>
  );
}

/** The truck that draws the road. Lies over the content. */
export function RoadTruck() {
  return (
    <svg className={`${styles.map} ${styles.over}`} aria-hidden="true">
      <g className={`${styles.rig} ${styles.whiteTruck}`} data-road="rig">
        <g data-road="tractor">
          <TopTractor />
        </g>
        <g data-road="trailer">
          <TopTrailer />
        </g>
      </g>
    </svg>
  );
}

/** A stop on the road. It lights up as the truck arrives. */
export function RoadMarker({ className = "" }: { className?: string }) {
  return <span className={`${styles.marker} ${className}`} data-road="marker" aria-hidden="true" />;
}
