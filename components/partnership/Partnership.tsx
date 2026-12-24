"use client";

import { useRef } from "react";
import { rollWheels } from "@/components/vehicles/rollWheels";
import { TRUCKS } from "@/components/vehicles/Trucks";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { site } from "@/lib/site";
import styles from "./Partnership.module.css";

/** Scroll distance of the change from hero to sky, in viewport heights. Part of .hold in Intro.module.css. */
const LEAVE = 1;

const HEADLINE = ["You drive.", "We make", "it count"];

const CHAPTERS: { truck: keyof typeof TRUCKS; title: string[]; text: string }[] = [
  {
    truck: "reefer",
    title: ["Find", "the loads"],
    text: "We help connect carriers with freight opportunities that fit their operations.",
  },
  {
    truck: "flatbed",
    title: ["Handle", "the details"],
    text: "We coordinate dispatch and load arrangements to simplify the process for carriers.",
  },
  {
    truck: "box",
    title: ["Keep", "you moving"],
    text: "We help keep your operation organized so you can focus on what matters most: driving.",
  },
];

/**
 * Section 02. The hero's sky arch grows until the visitor is through it, and this
 * scene is what lies on the other side.
 */
export function Partnership() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current!;
      const part = (name: string, within: ParentNode = scope) =>
        gsap.utils.toArray<HTMLElement>(within.querySelectorAll(`[data-part="${name}"]`));
      const hero = document.getElementById("hero")!;
      const heroPart = (name: string) =>
        gsap.utils.toArray<HTMLElement>(hero.querySelectorAll(`[data-hero="${name}"]`));

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const [sky] = part("sky");
        const [section] = part("section");
        const [opening] = heroPart("opening");

        const height = () => sky.offsetHeight;
        const top = () => section.getBoundingClientRect().top + window.scrollY;

        // The arch: from the hero's exact opening to a doorway wider than the screen.
        const arch = { grow: 0 };
        let from = { left: 0, right: 0, top: 0, bottom: 0 };
        const measure = () => {
          const a = opening.getBoundingClientRect();
          const h = hero.getBoundingClientRect();
          from = {
            left: a.left - h.left,
            right: sky.offsetWidth - (a.right - h.left),
            top: a.top - h.top,
            bottom: sky.offsetHeight - (a.bottom - h.top),
          };
        };
        const drawArch = () => {
          const { grow } = arch;
          const vw = sky.offsetWidth;
          const mix = gsap.utils.interpolate;
          const left = mix(from.left, -0.25 * vw, grow);
          const right = mix(from.right, -0.25 * vw, grow);
          const radius = (vw - left - right) / 2;
          sky.style.clipPath = `inset(${mix(from.top, -0.22 * vw, grow)}px ${right}px ${mix(from.bottom, 0, Math.min(1, grow * 2.5))}px ${left}px round ${radius}px ${radius}px 0 0)`;
        };

        // The hero trailers leave the way they came. xPercent, because Intro owns their x.
        const travel = (sign: number) => (_: number, line: HTMLElement) =>
          ((sign * 1.1 * window.innerWidth) / line.offsetWidth) * 100;

        const change = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => rollWheels([...heroPart("line-1"), ...heroPart("line-2")]),
          scrollTrigger: {
            start: () => top() - LEAVE * height(),
            end: () => top() + height(),
            scrub: 0.5,
            invalidateOnRefresh: true,
            onRefresh: () => {
              measure();
              drawArch();
            },
          },
        });
        change
          .to(heroPart("line-1"), { xPercent: travel(-1), duration: 0.36, ease: "power2.in" }, 0)
          .to(heroPart("line-2"), { xPercent: travel(1), duration: 0.36, ease: "power2.in" }, 0)
          .set(sky, { visibility: "visible" }, 0.36)
          .to(arch, { grow: 1, duration: 0.42, ease: "power2.in", onUpdate: drawArch }, 0.36)
          // This scene has scrolled over its own sky by now.
          .set(sky, { visibility: "hidden" }, LEAVE + 1);
        part("line").forEach((line, i) => {
          change.from(line, { yPercent: 115, duration: 0.3, ease: "power3.out" }, 0.78 + i * 0.08);
        });

        // Chapters: the road runs out ahead of a truck, which drives in and stops above the title.
        part("chapter").forEach((chapter) => {
          const [truck] = part("truck", chapter);
          const chapterTop = () => chapter.getBoundingClientRect().top + window.scrollY;
          // Never before the sky fills the screen, and always finished by the end of the page.
          const start = () => Math.max(chapterTop() - 0.92 * window.innerHeight, top() - 0.1 * height());
          const end = () =>
            Math.min(
              Math.max(chapterTop() - 0.48 * window.innerHeight, start() + 0.35 * height()),
              ScrollTrigger.maxScroll(window),
            );
          const scene = gsap
            .timeline({
              defaults: { ease: "none" },
              onUpdate: () => rollWheels([truck]),
              scrollTrigger: {
                start,
                end,
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            })
            .from(part("rule", chapter), { scaleX: 0, duration: 0.65, ease: "power2.out" }, 0)
            .from(
              truck,
              {
                x: () => -(truck.offsetLeft + chapter.getBoundingClientRect().left + truck.offsetWidth),
                duration: 0.8,
                ease: "power2.out",
              },
              0,
            )
            .from(part("number", chapter), { yPercent: 105, duration: 0.5, ease: "power3.out" }, 0.15)
            .from(part("text", chapter), { y: 24, opacity: 0, duration: 0.35 }, 0.6);
          part("title", chapter).forEach((line, i) => {
            scene.from(line, { yPercent: 115, duration: 0.5, ease: "power3.out" }, 0.25 + i * 0.1);
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className={styles.sky} data-part="sky" aria-hidden="true" />
      <section
        id={site.partnershipId}
        className={styles.section}
        data-part="section"
        data-surface="sky"
        aria-labelledby="partnership-title"
      >
        <h2 id="partnership-title" className={styles.headline}>
          {HEADLINE.map((line, i) => (
            <span key={line} className={styles.mask}>
              <span className={styles.line} data-part="line">
                {line}
                {i === HEADLINE.length - 1 ? <span className={styles.stop}>.</span> : " "}
              </span>
            </span>
          ))}
        </h2>
        <ol className={styles.chapters}>
          {CHAPTERS.map(({ truck, title, text }, i) => {
            const { Drawing, length } = TRUCKS[truck];
            return (
              <li key={title[0]} className={styles.chapter} data-part="chapter">
                <span className={styles.rule} data-part="rule" />
                <div
                  className={styles.truck}
                  data-part="truck"
                  data-length={length}
                  style={{ "--length": length } as React.CSSProperties}
                >
                  <div className={styles.shift}>
                    <Drawing />
                  </div>
                </div>
                <span className={`${styles.mask} ${styles.number}`} aria-hidden="true">
                  <span className={styles.line} data-part="number">
                    0{i + 1}
                  </span>
                </span>
                <div className={styles.body}>
                  <h3 className={styles.title}>
                    {title.map((line) => (
                      <span key={line} className={styles.mask}>
                        <span className={styles.line} data-part="title">
                          {line}{" "}
                        </span>
                      </span>
                    ))}
                  </h3>
                  <p className={styles.text} data-part="text">
                    {text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
