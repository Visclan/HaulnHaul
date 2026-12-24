import { Brand } from "./Brand";
import { RunningGear } from "./RunningGear";
import { Tractor, TRACTOR_REACH } from "./Tractor";
import styles from "./vehicles.module.css";
import { ROAD, Wheel } from "./Wheel";

/** Drawings face left, like the parts they are built from. This turns them to drive to the right. */
function Truck({
  from,
  to,
  children,
  paint,
}: {
  from: number;
  to: number;
  children: React.ReactNode;
  paint?: React.ReactNode;
}) {
  return (
    <svg
      className={`${styles.truck} ${styles.orange}`}
      viewBox={`${from} 0 ${to - from} ${ROAD}`}
      data-mirrored="true"
      aria-hidden="true"
    >
      <g transform={`matrix(-1 0 0 1 ${from + to} 0)`}>{children}</g>
      {paint}
    </svg>
  );
}

export const TRAILER_END = 640;
/** Left edge of the wordmark on the sleeper, once the drawing is turned. */
const SLEEPER = TRAILER_END - TRACTOR_REACH + 41;

const FLAKE = [0, 60, 120, 180, 240, 300];
const RIBS = Array.from({ length: 25 }, (_, i) => 24 + i * 24);

/** Refrigerated trailer. `children` is what is painted on its side. */
export function ReeferTrailer({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <path d="M6 118H630V122H6Z" className={styles.frame} />
      {/* Fuel tank for the cooling unit, then the skirt */}
      <path d="M156 122H206V140Q206 146 200 146H162Q156 146 156 140Z" className={styles.steel} />
      <path d="M168 122V146M194 122V146" className={styles.skirtSeam} />
      <path d="M222 121H440L430 149H232Z" className={styles.skirt} />
      <path d="M296 121V149M368 121V149" className={styles.skirtSeam} />
      <RunningGear />
      <g className={styles.white}>
        <rect width="636" height="118" rx="1.5" className={styles.box} />
        <path d={RIBS.map((x) => `M${x} 8V108`).join("")} className={styles.seam} />
        <path
          d="M0 1.5Q0 0 1.5 0H634.5Q636 0 636 1.5V8H0ZM0 108H636V118H0ZM0 8H6V108H0ZM624 8H636V108H624Z"
          className={styles.rail}
        />
        <path d="M12 113H622" className={styles.tapeBand} />
        <path d="M12 113H622" className={styles.tapeMarks} />
        {children}
      </g>
      {/* Cooling unit on the nose */}
      <path d="M0 8H-20Q-27 8 -27 15V74Q-27 88 -13 88H0Z" className={styles.cooler} />
      <path d="M-22 18H-5M-22 24H-5M-22 30H-5M-22 36H-5M-22 42H-5" className={styles.vents} />
      <path d="M-22 54H-5V76H-14Q-22 76 -22 68Z" className={styles.dark} />
    </>
  );
}

function Reefer() {
  return (
    <Truck from={-TRACTOR_REACH} to={TRAILER_END} paint={<Brand x={SLEEPER} y={86} width={55.7} />}>
      <Tractor />
      <ReeferTrailer>
        {/* Snowflake */}
        <g transform="translate(318 58)" className={styles.flake}>
          {FLAKE.map((turn) => (
            <path
              key={turn}
              d="M0 0V-38M0 -24L-9 -33M0 -24L9 -33M0 -12L-7 -19M0 -12L7 -19"
              transform={`rotate(${turn})`}
            />
          ))}
        </g>
      </ReeferTrailer>
    </Truck>
  );
}

const BUNDLES = [26, 220, 414];
const BOARDS = [5, 10, 15, 20, 25, 30, 35];

/** Flatbed trailer. `children` is its load. */
export function FlatbedTrailer({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {/* Main beam and deck */}
      <path d="M0 108H636V116H470L440 126H150L120 118H0Z" className={styles.frame} />
      <RunningGear />
      <path d="M0 100H636V110H0Z" className={styles.deck} />
      <path d="M12 105H624" className={styles.tapeMarksOnDeck} />
      <path d="M0 44H6V100H0Z" className={styles.steel} />
      {children}
    </>
  );
}

function Flatbed() {
  return (
    <Truck from={-TRACTOR_REACH} to={TRAILER_END} paint={<Brand x={SLEEPER} y={86} width={55.7} />}>
      <Tractor />
      <FlatbedTrailer>
        {/* Strapped lumber, two bundles high */}
        {BUNDLES.map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            {[14, 57].map((y) => (
              <g key={y} transform={`translate(0 ${y})`}>
                <path d="M18 39H28V43H18ZM154 39H164V43H154Z" className={styles.dark} />
                <rect width="182" height="39" className={styles.lumber} />
                <path d={BOARDS.map((b) => `M0 ${b}H182`).join("")} className={styles.boards} />
              </g>
            ))}
            <path d="M46 13V104M136 13V104" className={styles.strap} />
          </g>
        ))}
      </FlatbedTrailer>
    </Truck>
  );
}

export const BOX_FROM = -122;
export const BOX_TO = 316;
const PANELS = Array.from({ length: 12 }, (_, i) => 24 + i * 24);

/** A 26 ft straight truck: the box rides on the truck's own frame. Its nose is at BOX_FROM. */
export function BoxTruckBody() {
  return (
    <>
      <path d="M-100 120H306V129H-100Z" className={styles.frame} />
      <path d="M14 126H76V141Q76 147 70 147H20Q14 147 14 141Z" className={styles.steel} />
      <path d="M30 126V147M60 126V147" className={styles.skirtSeam} />
      <path d="M237 124H239.5V154H237Z" className={styles.steel} />
      <path d="M298 118H304V144H298ZM290 141H314V147H290Z" className={styles.steel} />
      <Wheel x={211} />

      <g className={styles.white}>
        <rect y="6" width="312" height="113" rx="1.5" className={styles.box} />
        <path d={PANELS.map((x) => `M${x} 12V110`).join("")} className={styles.seam} />
        <path
          d="M0 7.5Q0 6 1.5 6H310.5Q312 6 312 7.5V12H0ZM0 110H312V119H0ZM0 12H5V110H0ZM304 12H312V110H304Z"
          className={styles.rail}
        />
        <path d="M10 114.5H302" className={styles.tapeBand} />
        <path d="M10 114.5H302" className={styles.tapeMarks} />
        <path d="M8 15h6v3h-6zM296 15h6v3h-6z" className={styles.light} />
      </g>

      {/* Cab */}
      <path
        d="M-6 122V60Q-6 55 -11 55H-42Q-50 55 -55 61L-76 87C-92 89 -104 92 -110 100Q-116 108 -117 122V138H-109V142A25 25 0 0 1 -59 142V147H-10Q-6 147 -6 143Z"
        className={styles.box}
      />
      <path d="M-59 122H-6V143Q-6 147 -10 147H-59Z" className={styles.rail} />
      <path d="M-52 130H-30V133H-52ZM-52 139H-30V142H-52Z" className={styles.dark} />
      <path d="M-47 63H-20Q-18 63 -18 65V87H-66Z" className={styles.glass} />
      <path d="M-40 63H-34L-52 87H-58Z" className={styles.glint} />
      <path d="M-14 61V122M-64 89V121H-14M-102 97L-72 93" className={styles.panel} />
      <path d="M-29 95H-20V98H-29Z" className={styles.dark} />
      <path d="M-70 68H-62" className={styles.brace} />
      <rect x="-77" y="63" width="7.5" height="22" rx="2.5" className={styles.dark} />
      <rect x="-77" y="63" width="7.5" height="22" rx="2.5" className={styles.mirrorEdge} />
      <path d="M-107 102L-95 99Q-94 108 -100 112L-109 113Z" className={styles.lamp} />
      <path d="M-122 126Q-122 121 -117 121H-104Q-106 130 -104 146H-113Q-122 146 -122 138Z" className={styles.steel} />
      <path d="M-34 57h6v2.5h-6z" className={styles.light} />
      <path d="M-109 144V142A25 25 0 0 1 -59 142V144Z" className={styles.dark} />
      <Wheel x={-84} />
    </>
  );
}

function BoxTruck() {
  return (
    <Truck
      from={BOX_FROM}
      to={BOX_TO}
      paint={
        <g className={styles.white}>
          <Brand x={-62} y={74} width={196} />
        </g>
      }
    >
      <BoxTruckBody />
    </Truck>
  );
}

/** Lengths are in inches, so every truck can be shown at the same scale. */
export const TRUCKS = {
  reefer: { Drawing: Reefer, length: TRACTOR_REACH + TRAILER_END },
  flatbed: { Drawing: Flatbed, length: TRACTOR_REACH + TRAILER_END },
  box: { Drawing: BoxTruck, length: BOX_TO - BOX_FROM },
};
