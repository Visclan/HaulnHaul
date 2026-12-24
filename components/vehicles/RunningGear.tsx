import styles from "./vehicles.module.css";
import { Wheel } from "./Wheel";

/** Landing gear, tandem axles and rear bumper shared by the 53 ft trailers. */
export function RunningGear() {
  return (
    <>
      <path d="M112 146L146 121" className={styles.brace} />
      <path d="M103 118H111V147H103ZM98 147H116V150H98Z" className={styles.steel} />
      <path d="M107 130H96V137" className={styles.brace} />
      <path d="M452 121H616V127H452Z" className={styles.steel} />
      <path d="M488 127H512L504 142H496ZM537 127H561L553 142H545Z" className={styles.frame} />
      <path d="M574 122H576.5V153H574Z" className={styles.steel} />
      <path d="M625 118H630V143H625Z" className={styles.steel} />
      <path d="M620 141H636V146H620Z" className={styles.tapeBase} />
      <Wheel x={500} />
      <Wheel x={549} />
    </>
  );
}
