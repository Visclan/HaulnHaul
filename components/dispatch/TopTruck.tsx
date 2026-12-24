import styles from "./Dispatch.module.css";

/** Seen from above, in inches, facing right. The trailer turns about the kingpin at (0, 0). */
export const TRUCK = { width: 102, kingpinToSteer: 128, kingpinToAxles: 300, nose: 178, tail: 372 };

export function TopTrailer() {
  return (
    <>
      <rect x={-TRUCK.tail} y="-51" width={TRUCK.tail + 26} height="102" rx="3" className={styles.body} />
      <path d="M-330 -51V51M-270 -51V51M-210 -51V51M-150 -51V51M-90 -51V51M-30 -51V51" className={styles.ribs} />
    </>
  );
}

export function TopTractor() {
  return (
    <>
      <path d="M-40 -20H60V20H-40Z" className={styles.chassis} />
      <path
        d="M44 -46Q44 -50 48 -50H122Q128 -50 134 -46L166 -38Q178 -34 178 -20V20Q178 34 166 38L134 46Q128 50 122 50H48Q44 50 44 46Z"
        className={styles.body}
      />
      <path d="M112 -42Q132 -36 136 -30V30Q132 36 112 42Q120 20 120 0Q120 -20 112 -42Z" className={styles.glass} />
      <path d="M118 -62H128V-50H118ZM118 50H128V62H118Z" className={styles.chassis} />
      <path d="M62 -34V34M80 -34V34" className={styles.ribs} />
    </>
  );
}

export function TopTruck() {
  return (
    <>
      <TopTractor />
      <TopTrailer />
    </>
  );
}
