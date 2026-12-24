"use client";

import { useLayoutEffect, useRef } from "react";
import { DryVan } from "@/components/vehicles/DryVan";
import { Tractor, TRACTOR_REACH } from "@/components/vehicles/Tractor";
import { BOX_FROM, BoxTruckBody, FlatbedTrailer, ReeferTrailer, TRAILER_END } from "@/components/vehicles/Trucks";
import vehicles from "@/components/vehicles/vehicles.module.css";
import { ROAD, WHEEL_RADIUS } from "@/components/vehicles/Wheel";
import { gsap, useGSAP } from "@/lib/motion";
import { digits, type Equipment } from "./details";
import styles from "./Carrier.module.css";

const LENGTH = TRAILER_END + TRACTOR_REACH;
/** From the front bumper of one truck to the rear of the next. */
const HEADWAY = 70;

/** Vehicle drawings face left. This turns them to drive right, with the front bumper at LENGTH. */
const TURN = `matrix(-1 0 0 1 ${TRAILER_END} 0)`;
const TURN_BOX = `matrix(-1 0 0 1 ${LENGTH + BOX_FROM} 0)`;

/** The tarp over the flatbed's load: the panel that carries the name. */
const TARP = "M22 100V20Q22 10 32 10H604Q614 10 614 20V100Z";
const FOLDS = [118, 216, 420, 518];

/** Where the name goes on each vehicle, left to right. */
const PANEL = {
  van: { from: 14, to: 626, y: 78 },
  reefer: { from: 16, to: 624, y: 80 },
  flatbed: { from: 40, to: 596, y: 78 },
  box: { from: LENGTH + BOX_FROM - 304, to: LENGTH + BOX_FROM - 8, y: 80 },
};
const LETTERING = 64;

/** Lettering that shrinks to fit the side it is painted on. */
function Lettering({ on, children }: { on: keyof typeof PANEL; children: string }) {
  const text = useRef<SVGTextElement>(null);
  const { from, to, y } = PANEL[on];
  useLayoutEffect(() => {
    const el = text.current!;
    const fit = () => {
      el.style.fontSize = `${LETTERING}px`;
      const size = LETTERING * Math.min(1, (to - from - 28) / (el.getComputedTextLength() || 1));
      el.style.fontSize = `${size}px`;
      // Keeps small lettering in the middle of the panel.
      el.setAttribute("y", `${y - (LETTERING - size) * 0.35}`);
    };
    fit();
    document.fonts.ready.then(fit);
  }, [children, from, to, y]);
  return (
    <text ref={text} x={(from + to) / 2} y={y} textAnchor="middle" className={styles.lettering}>
      {children}
    </text>
  );
}

function Load({ kind, name }: { kind: Equipment; name: string }) {
  if (kind === "power" || kind === "other") return null;
  const lettering = <Lettering on={kind}>{name}</Lettering>;
  if (kind === "box") {
    return (
      <>
        <g transform={TURN_BOX}>
          <BoxTruckBody />
        </g>
        {lettering}
      </>
    );
  }
  return (
    <>
      <g transform={TURN}>
        {kind === "van" && <DryVan />}
        {kind === "reefer" && <ReeferTrailer />}
        {kind === "flatbed" && (
          <FlatbedTrailer>
            <path d={TARP} className={styles.tarp} />
            <path d={FOLDS.map((x) => `M${x} 12V100`).join("")} className={styles.folds} />
          </FlatbedTrailer>
        )}
      </g>
      {kind === "flatbed" ? <g className={styles.onTarp}>{lettering}</g> : lettering}
    </>
  );
}

function Cab({ mc, dot }: { mc: string; dot: string }) {
  const lines = [dot && `USDOT ${dot}`, mc && `MC ${mc}`].filter(Boolean);
  return (
    <>
      <g transform={TURN}>
        <Tractor />
      </g>
      {/* Carriers show their numbers on the side of the cab. */}
      {lines.map((line, i) => (
        <text key={i} x={TRAILER_END + 68} y={78 + i * 9.5} textAnchor="middle" className={styles.numbers}>
          {line}
        </text>
      ))}
    </>
  );
}

const KINDS: Equipment[] = ["van", "reefer", "flatbed", "box"];

type Props = {
  /** Chosen equipment, the latest last. */
  equipment: Equipment[];
  name: string;
  mc: string;
  dot: string;
  trucks: number;
  /** 0 to 1: how far along the road it stands. */
  progress: number;
  /** The scene has opened, so it may drive in. */
  arrived: boolean;
  sent: boolean;
};

/** The carrier's own truck. It is put together from the answers in the form. */
export function Rig({ equipment, name, mc, dot, trucks, progress, arrived, sent }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const kind = equipment.at(-1) ?? "van";
  const second = equipment.at(-2) ?? kind;
  const convoy = trucks > 1;
  // With a second truck behind it, the first one starts further along.
  const along = convoy ? 0.4 + 0.6 * progress : progress;
  const lettering = name.trim().slice(0, 60) || "Your name here";
  const cab = { mc: digits(mc).slice(0, 8), dot: digits(dot).slice(0, 8) };

  useGSAP(
    () => {
      const rig = root.current!;
      const parts = gsap.utils.toArray<SVGGElement>(rig.querySelectorAll("[data-rig]"));
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scale = rig.offsetWidth / LENGTH;
      // Far enough to leave the screen from any place on the road, in inches.
      const away = window.innerWidth / scale + LENGTH;
      const x = (el: Element) => Number(gsap.getProperty(el, "x"));

      const roll = () => {
        const base = x(rig) / scale;
        for (const part of parts) {
          // The drawings are mirrored, so their wheels turn the other way.
          const turn = (((base + x(part)) / WHEEL_RADIUS) * -180) / Math.PI;
          part
            .querySelectorAll("[data-wheel]")
            .forEach((wheel) => wheel.setAttribute("transform", `rotate(${turn.toFixed(1)})`));
        }
      };

      const shown = (part: string) => {
        if (!arrived) return false;
        if (part === "tractor") return kind !== "box";
        if (part === "convoy") return convoy;
        return part === kind;
      };

      // Answers can come faster than trucks move. The newest one takes over from wherever things are.
      gsap.killTweensOf([rig, ...parts]);
      const change = gsap.timeline({ onUpdate: roll });
      let joins = false;
      for (const part of parts) {
        const id = part.dataset.rig!;
        const show = shown(id);
        // A tractor backs in from the front. Everything else comes up from behind.
        const front = id === "tractor";
        const was = part.dataset.shown;
        part.dataset.shown = String(show);
        if (show) {
          if (was !== "true") gsap.set(part, { x: front ? away : -away });
          if (was !== "true" && id !== "convoy" && id !== "box") joins = true;
          gsap.set(part, { visibility: "visible" });
          change.to(part, { x: 0, duration: still ? 0 : 1.1, ease: "arrive" }, still || !arrived ? 0 : 0.25);
        } else if (was !== undefined) {
          // The box truck drives off. A trailer is pulled away behind.
          const to = front || id === "box" ? away : -away;
          change.to(part, { x: to, duration: still ? 0 : 0.6, ease: "depart" }, 0).set(part, { visibility: "hidden" });
        } else {
          gsap.set(part, { x: front ? away : -away, visibility: "hidden" });
        }
      }

      const room = rig.parentElement!.clientWidth;
      const slack = Math.max(0, room - rig.offsetWidth);
      const place = sent ? window.innerWidth + rig.offsetWidth * (convoy ? 2.2 : 1.1) : slack * along;
      change.to(
        rig,
        { x: place, duration: still ? 0 : sent ? 2.2 : 1.2, ease: sent ? "power2.in" : "travel" },
        joins && !sent ? 0.1 : 0,
      );
      // The coupling: the truck takes the weight and settles.
      if (joins && !still && KINDS.includes(kind) && kind !== "box") {
        const [tractor] = parts.filter((part) => part.dataset.rig === "tractor");
        if (tractor.dataset.shown === "true") {
          change
            .to(tractor, { x: 5, duration: 0.1, ease: "power1.out" }, 1.35)
            .to(tractor, { x: 0, duration: 0.4, ease: "arrive" }, 1.45);
        }
      }
    },
    { dependencies: [kind, convoy, along, arrived, sent], scope: root },
  );

  // Stays in place when the window changes size.
  useGSAP(
    (_, contextSafe) => {
      const rig = root.current!;
      const settle = contextSafe!(() => {
        if (sent || gsap.isTweening(rig)) return;
        gsap.set(rig, { x: Math.max(0, rig.parentElement!.clientWidth - rig.offsetWidth) * along });
      });
      window.addEventListener("resize", settle);
      return () => window.removeEventListener("resize", settle);
    },
    { dependencies: [along, sent], scope: root },
  );

  return (
    <div ref={root} className={`${styles.rig} ${vehicles.white}`} aria-hidden="true">
      <svg viewBox={`0 0 ${LENGTH} ${ROAD}`} className={vehicles.truck}>
        <g transform={`translate(${-LENGTH - HEADWAY} 0)`}>
          <g data-rig="convoy">
            {second !== "box" && <Cab {...cab} />}
            <Load kind={second} name={lettering} />
          </g>
        </g>
        <g data-rig="tractor">
          <Cab {...cab} />
        </g>
        {KINDS.map((each) => (
          <g key={each} data-rig={each}>
            <Load kind={each} name={lettering} />
          </g>
        ))}
      </svg>
    </div>
  );
}
