"use client";

import Image from "next/image";
import { useRef } from "react";
import { RoadMap, RoadMarker, RoadTruck } from "@/components/route/Road";
import { createRoad, type Point } from "@/components/route/createRoad";
import { gsap, useGSAP } from "@/lib/motion";
import { site } from "@/lib/site";
import highway from "./highway.jpg";
import styles from "./Journey.module.css";

const LINES = [
  { word: "mile", place: "On the road" },
  { word: "load", place: "In the trailer" },
  { word: "detail", place: "At dispatch" },
];

/**
 * Section 04. Day breaks over the black of section 03, and its road comes back from the
 * edge where it left, to run around the photograph.
 */
export function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const section = root.current!;
      const part = (name: string, within: ParentNode = section) =>
        gsap.utils.toArray<HTMLElement>(within.querySelectorAll(`[data-part="${name}"]`));
      const [day] = part("day");
      const [frame] = part("frame");
      const [photo] = part("photo");
      const [copy] = part("copy");
      const road = createRoad(section);

      // The road keeps to the middle of the space around the photograph.
      const build = () => {
        const box = section.getBoundingClientRect();
        const middle = (el: Element) => {
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
        };
        const stops = road.markers.map(middle);
        const [above, beside, below] = stops;
        road.measure();
        const points: Point[] = [
          { x: box.width + road.beyond, y: above.y },
          { x: beside.x, y: above.y },
        ];
        if (window.matchMedia("(min-width: 48rem)").matches) {
          points.push({ x: beside.x, y: below.y }, { x: box.width + road.beyond, y: below.y });
        } else {
          points.push({ x: beside.x, y: box.height + road.beyond });
        }
        // Concentric with the photograph's rounded shoulder.
        const shoulder = parseFloat(getComputedStyle(frame).borderTopLeftRadius);
        const gap = frame.getBoundingClientRect().left - box.left - beside.x;
        road.lay(points, shoulder + gap, stops);
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const still = contextSafe!(() => {
          build();
          road.drive(road.total, (road.reached[1] + road.reached[2]) / 2);
        });
        const observer = new ResizeObserver(still);
        observer.observe(section);
        return () => observer.disconnect();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Daybreak: the horizon is a curve that flattens as the light surface rises.
        gsap.fromTo(
          day,
          { "--horizon": 1 },
          {
            "--horizon": 0,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top 12%", scrub: true },
          },
        );

        // No `once` on these triggers: they play once anyway, and GSAP fails if one removes itself while others are being set up.
        // Headline: each line rises from its rule.
        part("row").forEach((row, i) => {
          const scene = gsap
            .timeline({
              defaults: { duration: 0.8, ease: "arrive" },
              scrollTrigger: { trigger: row, start: "top 84%" },
            })
            .from(part("rule", row), { scaleX: 0, duration: 1.2, ease: "travel" }, 0)
            .from(part("line", row), { yPercent: 115 }, 0.1)
            .from(part("place", row), { x: 24, opacity: 0, ease: "power2.out" }, 0.4);
          if (i === LINES.length - 1) {
            scene.from(part("block", row), { scaleX: 0, duration: 0.6, ease: "travel" }, 0.55);
          }
        });

        // Photograph: opens from its lower edge, then drifts inside its frame.
        gsap
          .timeline({ scrollTrigger: { trigger: frame, start: "top 80%" } })
          .fromTo(
            part("shutter"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "travel" },
          )
          .from(part("lens"), { scale: 1.08, duration: 1.2, ease: "travel" }, 0);
        gsap.fromTo(
          photo,
          { yPercent: -3.4 },
          {
            yPercent: 3.4,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        part("sentence", copy).forEach((sentence, i) => {
          gsap.from(sentence, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.12,
            ease: "power2.out",
            scrollTrigger: { trigger: copy, start: "top 82%" },
          });
        });

        // The drive around the photograph.
        const now = { distance: 0 };
        const follow = gsap.quickTo(now, "distance", {
          duration: 0.5,
          ease: "power3.out",
          onUpdate: () => road.drive(now.distance),
        });
        gsap.timeline({
          scrollTrigger: {
            trigger: road.markers[0],
            start: "center 92%",
            endTrigger: section,
            end: "bottom bottom",
            onRefresh: (self) => {
              build();
              now.distance = self.progress * road.total;
              follow(now.distance, now.distance);
              road.drive(now.distance);
            },
            onUpdate: (self) => {
              // A page restored part-way down updates before its first refresh has laid the road.
              if (road.total) follow(self.progress * road.total);
            },
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id={site.approachId} className={styles.section} aria-labelledby="journey-title">
      <div className={styles.day} data-part="day" data-surface="bone">
        <RoadMap />

        <h2 id="journey-title" className={styles.headline}>
          {LINES.map(({ word, place }, i) => (
            <span key={word} className={styles.row} data-part="row">
              <span className={styles.mask}>
                <span className={styles.line} data-part="line">
                  Every{" "}
                  {i === LINES.length - 1 ? (
                    <span className={styles.marked}>
                      <span className={styles.block} data-part="block" />
                      {word}.
                    </span>
                  ) : (
                    `${word}.`
                  )}{" "}
                </span>
              </span>
              <span className={styles.place} data-part="place" aria-hidden="true">
                {place}
              </span>
              <span className={styles.rule} data-part="rule" />
            </span>
          ))}
        </h2>

        <div className={styles.scene}>
          <RoadMarker className={styles.above} />
          <RoadMarker className={styles.beside} />
          <RoadMarker className={styles.below} />
          <div className={styles.frame} data-part="frame">
            <div className={styles.shutter} data-part="shutter">
              <div className={styles.lens} data-part="lens">
                <Image
                  src={highway}
                  alt="A blue semi-truck pulls a white trailer along an open highway below a mountain range."
                  sizes="(min-width: 48rem) 92vw, 160vw"
                  className={styles.photo}
                  data-part="photo"
                />
              </div>
            </div>
          </div>
          <p className={styles.copy} data-part="copy">
            <span className={styles.lead} data-part="sentence">
              Behind every successful haul is a dispatch operation working to keep things moving.{" "}
            </span>
            <span className={styles.follow} data-part="sentence">
              We help take care of the details while you focus on the road.
            </span>
          </p>
        </div>

        <RoadTruck />
      </div>
    </section>
  );
}
