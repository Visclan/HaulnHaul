import { Brand } from "./Brand";
import { DryVan, VAN_LENGTH } from "./DryVan";
import { Tractor } from "./Tractor";
import styles from "./vehicles.module.css";
import { ROAD } from "./Wheel";

type Props = {
  tone: "white" | "orange";
  /** Which way the truck faces. */
  nose: "left" | "right";
  className?: string;
  children: string;
};

/** A truck and trailer with a line of the headline painted on the side. The box is the trailer; the truck reaches out ahead of it. */
export function HeadlineRig({ tone, nose, className = "", children, ...rest }: Props & { "data-hero"?: string }) {
  return (
    <span
      className={`${styles.trailer} ${styles[tone]} ${styles[nose]} ${className}`}
      data-length={VAN_LENGTH}
      {...rest}
    >
      <svg
        className={styles.drawing}
        data-mirrored={nose === "right"}
        viewBox={`0 0 ${VAN_LENGTH} ${ROAD}`}
        aria-hidden="true"
      >
        <g transform={nose === "right" ? `matrix(-1 0 0 1 ${VAN_LENGTH} 0)` : undefined}>
          <Tractor />

          <DryVan />
        </g>
        {/* Outside the mirrored group, so it always reads the right way round. */}
        <Brand x={nose === "left" ? -97 : VAN_LENGTH + 41} y={86} width={55.7} />
        <text
          x={nose === "left" ? 616 : 20}
          y="101"
          textAnchor={nose === "left" ? "end" : "start"}
          className={styles.size}
        >
          53′
        </text>
      </svg>
      <span className={styles.lettering}>{children}</span>
    </span>
  );
}
