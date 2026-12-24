"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import styles from "./Dispatch.module.css";
import { lengthAtY, roadPath, type Point } from "./route";
import { TopTractor, TopTrailer, TRUCK } from "./TopTruck";
import { Loads, Trip, Yard } from "./Visuals";

const SERVICES = [
  {
    title: ["Freight", "sourcing"],
    text: "We look for freight opportunities that fit your equipment and the way you operate.",
    Visual: Loads,
  },
  {
    title: ["Dispatch", "coordination"],
    text: "We coordinate dispatch and load arrangements for you, so there is less to sort out from the cab.",
    Visual: Trip,
  },
  {
    title: ["Carrier", "support"],
    text: "We help keep your transportation operation organized, so your attention can stay on the road.",
    Visual: Yard,
  },
];

/** Where in the viewport the truck meets a marker. */
const MEET = 0.6;

function Headline() {
  const line = (content: React.ReactNode) => (
    <span className={styles.mask}>
      <span className={styles.line} data-part="line">
        {content}{" "}
      </span>
    </span>
  );
  return (
    <>
      {line("The road")}
      {line("is yours.")}
      {line(
        <>
          The <span className={styles.loads}>loads</span>
        </>,
      )}
      {line(
        <>
          are ours
          <span className={styles.stopMark} data-part="stop">
            .
          </span>
        </>,
      )}
    </>
  );
}

/**
 * Section 03. The sky of section 02 closes into the full stop of the headline, and the
 * route starts from that point. A truck draws it, scrubbed by the scroll, past each service.
 */
export function Dispatch() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const section = root.current!;
      const part = <T extends Element = HTMLElement>(name: string, within: ParentNode = section) =>
        gsap.utils.toArray<T>(within.querySelectorAll(`[data-part="${name}"]`));
      const [opening] = part("opening");
      const [stage] = part("stage");
      const [sky] = part("sky");
      const [stop] = part("stop", stage);
      const [stub] = part("stub");
      const [road] = part<SVGPathElement>("road");
      const [route] = part<SVGPathElement>("route");
      const [centre] = part<SVGPathElement>("centre");
      const [rig] = part<SVGGElement>("rig");
      const [tractor] = part<SVGGElement>("tractor");
      const [trailer] = part<SVGGElement>("trailer");
      const markers = part("marker");
      const services = part("service");

      // Offsets, not rectangles, because the headline lines may be mid-animation.
      const stopInStage = () => {
        let x = 0;
        let y = 0;
        for (let el: HTMLElement | null = stop; el && el !== stage; el = el.offsetParent as HTMLElement | null) {
          x += el.offsetLeft;
          y += el.offsetTop;
        }
        const size = stop.offsetWidth;
        return { x: x + size / 2, y: y + size / 2, size };
      };

      // The road, laid through the full stop and the three markers wherever the layout puts them.
      let total = 0;
      let scale = 1;
      let reached: number[] = [];
      const build = () => {
        const box = section.getBoundingClientRect();
        const dot = stopInStage();
        const rows = services.map((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top - box.top, bottom: r.bottom - box.top };
        });
        const stops = markers.map((el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
        });
        const width = parseFloat(getComputedStyle(route).strokeWidth);
        scale = (width * 0.68) / TRUCK.width;
        const bend = (rows[1].top - rows[0].bottom) / 2;
        const beyond = (TRUCK.nose + TRUCK.tail) * scale;

        const points: Point[] = [
          { x: dot.x, y: opening.offsetTop + opening.offsetHeight - stage.offsetHeight + dot.y },
        ];
        stops.forEach((marker, i) => {
          const from = points[points.length - 1].x;
          if (Math.abs(from - marker.x) > 1) {
            points.push({ x: from, y: rows[i].top - bend }, { x: marker.x, y: rows[i].top - bend });
          }
        });
        // The road leaves the page: to the right where there is room for bends, straight down on phones.
        const last = stops[stops.length - 1];
        if (window.matchMedia("(min-width: 48rem)").matches) {
          const y = rows[rows.length - 1].bottom + bend;
          points.push({ x: last.x, y }, { x: box.width + beyond, y });
        } else {
          points.push({ x: last.x, y: box.height + beyond });
        }

        stub.style.left = `${dot.x}px`;
        stub.style.top = `${dot.y}px`;
        const d = roadPath(points, bend);
        [road, route, centre].forEach((path) => path.setAttribute("d", d));
        total = route.getTotalLength();
        reached = stops.map((marker) => lengthAtY(route, total, marker.y));
        route.style.strokeDasharray = `${total}`;
      };

      const place = (el: SVGGElement, at: DOMPoint, from: DOMPoint, to: DOMPoint) => {
        const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
        el.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${angle}) scale(${scale})`);
      };
      /** Lays the orange as far as `distance` and puts the truck's kingpin there. */
      const drive = (distance: number, truckAt = distance) => {
        route.style.strokeDashoffset = `${total - distance}`;
        const pin = route.getPointAtLength(truckAt);
        const steer = route.getPointAtLength(truckAt + TRUCK.kingpinToSteer * scale);
        const axles = route.getPointAtLength(truckAt - TRUCK.kingpinToAxles * scale);
        // Not until the whole truck fits on the road.
        const length = TRUCK.tail * scale;
        rig.style.opacity = `${gsap.utils.clamp(0, 1, (truckAt - length) / length)}`;
        if (truckAt > length) {
          if (truckAt + TRUCK.kingpinToSteer * scale < total) place(tractor, pin, pin, steer);
          place(trailer, pin, axles, pin);
        }
        markers.forEach((marker, i) => marker.toggleAttribute("data-on", distance >= reached[i] - 1));
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const still = contextSafe!(() => {
          build();
          drive(total, (reached[1] + reached[2]) / 2);
        });
        const observer = new ResizeObserver(still);
        observer.observe(section);
        return () => observer.disconnect();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The sky: an upturned arch while it rises with the page, then a circle that closes into the full stop.
        const shape = { bowl: 0, close: 0 };
        const drawSky = () => {
          const { bowl, close } = shape;
          const mix = gsap.utils.interpolate;
          const vw = stage.offsetWidth;
          const vh = stage.offsetHeight;
          const dot = stopInStage();
          const w = vw * Math.pow(dot.size / vw, close);
          const h = vh * Math.pow(dot.size / vh, close);
          const x = mix(vw / 2, dot.x, close);
          const y = mix(vh / 2, dot.y, close);
          const top = (Math.min(1, close * 3) * Math.min(w, h)) / 2;
          const bottom = bowl * Math.min(w / 2, h - top);
          sky.style.clipPath = `inset(${y - h / 2}px ${vw - x - w / 2}px ${vh - y - h / 2}px ${x - w / 2}px round ${top}px ${top}px ${bottom}px ${bottom}px)`;
          // Until it lands, the sky itself is the full stop.
          stop.style.visibility = close < 1 ? "hidden" : "";
        };
        const enter = gsap
          .timeline({
            defaults: { ease: "none" },
            onUpdate: drawSky,
            scrollTrigger: { trigger: opening, start: "top bottom", end: "top top", scrub: true },
          })
          .to(shape, { bowl: 1, duration: 0.7 }, 0.3);
        // Both copies of the headline rise together.
        [stage.querySelector("h2")!, sky].forEach((copy) => {
          part("line", copy).forEach((line, i) => {
            enter.from(line, { yPercent: 115, duration: 0.4, ease: "power3.out" }, 0.25 + i * 0.11);
          });
        });
        gsap
          .timeline({
            defaults: { ease: "none" },
            onUpdate: drawSky,
            scrollTrigger: { trigger: opening, start: "top top", end: "bottom bottom", scrub: 0.4 },
          })
          .to(shape, { close: 1, duration: 0.86, ease: "power1.inOut" }, 0)
          .set({}, {}, 1);

        // The drive: between the points where it meets each marker, distance follows the scroll evenly.
        const now = { distance: 0 };
        const follow = gsap.quickTo(now, "distance", {
          duration: 0.5,
          ease: "power3.out",
          onUpdate: () => drive(now.distance),
        });
        let scrolls: number[] = [];
        let distances: number[] = [];
        // Once the stage lets go, the map lines up with the stub and takes over from it.
        const holdStub = (self: ScrollTrigger) => {
          stub.style.visibility = self.scroll() < self.start ? "visible" : "hidden";
        };
        const target = (scroll: number) => {
          const i = Math.max(
            1,
            scrolls.findIndex((s) => scroll <= s),
          );
          if (scroll >= scrolls[scrolls.length - 1]) return total;
          return gsap.utils.clamp(
            0,
            total,
            gsap.utils.mapRange(scrolls[i - 1], scrolls[i], distances[i - 1], distances[i], scroll),
          );
        };
        ScrollTrigger.create({
          trigger: opening,
          start: "bottom bottom",
          endTrigger: section,
          end: "bottom bottom",
          onRefresh: (self) => {
            build();
            const top = section.getBoundingClientRect().top + window.scrollY;
            const meets = markers.map((marker) => {
              const r = marker.getBoundingClientRect();
              return r.top + r.height / 2 + window.scrollY - MEET * window.innerHeight;
            });
            scrolls = [self.start];
            // In order, and all met before the page can run out.
            meets.forEach((meet, i) => {
              const latest = self.end - (meets.length - i) * 40;
              scrolls.push(Math.min(Math.max(meet, scrolls[i] + 40, top), latest));
            });
            scrolls.push(self.end);
            distances = [0, ...reached, total];
            now.distance = target(self.scroll());
            follow(now.distance, now.distance);
            drive(now.distance);
            holdStub(self);
          },
          onUpdate: (self) => {
            // A page restored part-way down updates before its first refresh has laid the road.
            if (!total) return;
            follow(target(self.scroll()));
            holdStub(self);
          },
        });

        // Each service enters once, and its drawing plays out what the service does.
        services.forEach((service, i) => {
          const draw = (name: string) => service.querySelectorAll(`[data-draw="${name}"]`);
          const scene = gsap
            .timeline({
              defaults: { duration: 0.8, ease: "arrive" },
              scrollTrigger: { trigger: service, start: "top 78%", once: true },
            })
            .from(part("number", service), { scale: 0.4, opacity: 0 }, 0)
            .from(part("text", service), { y: 24, opacity: 0, ease: "power2.out" }, 0.35);
          part("title", service).forEach((line, n) => {
            scene.from(line, { yPercent: 115 }, 0.1 + n * 0.08);
          });
          if (i === 0) {
            scene
              .from(draw("pallet"), { opacity: 0, duration: 0.4, stagger: 0.03 }, 0.3)
              .set(draw("found"), { opacity: 0 }, 0)
              .fromTo(draw("finder"), { x: -232, y: -116, opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.6)
              .to(draw("finder"), { x: 116, duration: 0.55, ease: "travel" }, 0.9)
              .to(draw("finder"), { x: -116, y: 116, duration: 0.55, ease: "travel" }, 1.5)
              .to(draw("finder"), { x: 0, y: 0, duration: 0.55, ease: "travel" }, 2.1)
              .to(draw("found"), { opacity: 1, duration: 0.22 }, 2.6);
          } else if (i === 1) {
            scene
              .from(draw("truck"), { x: -170, duration: 2, ease: "travel" }, 0.5)
              .fromTo(
                draw("lane"),
                { strokeDashoffset: 100 },
                { strokeDashoffset: 32, duration: 2, ease: "travel" },
                0.5,
              )
              .from(draw("arrive"), { scale: 0, transformOrigin: "50% 50%", duration: 0.45 }, 2.2);
          } else {
            draw("parked").forEach((truck, n) => {
              scene.from(truck, { y: 380, duration: 1.1 }, 0.3 + [0, 2, 4, 1, 3].indexOf(n) * 0.14);
            });
          }
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.section} data-surface="ink" aria-labelledby="dispatch-title">
      <svg className={styles.map} aria-hidden="true">
        <path className={styles.road} data-part="road" />
        <path className={styles.route} data-part="route" />
        <path className={styles.centre} data-part="centre" />
      </svg>

      <div className={styles.opening} data-part="opening">
        <div className={styles.stage} data-part="stage">
          <span className={styles.stub} data-part="stub" aria-hidden="true" />
          <h2 id="dispatch-title" className={styles.headline}>
            <Headline />
          </h2>
          <div className={styles.sky} data-part="sky" data-surface="sky" aria-hidden="true">
            <div className={styles.headline}>
              <Headline />
            </div>
          </div>
        </div>
      </div>

      <ol className={styles.services}>
        {SERVICES.map(({ title, text, Visual }, i) => (
          <li key={title[0]} className={styles.service} data-part="service">
            <span className={styles.marker} data-part="marker" aria-hidden="true" />
            <div className={styles.copy}>
              <span className={styles.number} data-part="number" aria-hidden="true">
                0{i + 1}
              </span>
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
            <div className={styles.visual}>
              <Visual />
            </div>
          </li>
        ))}
      </ol>

      <svg className={`${styles.map} ${styles.over}`} aria-hidden="true">
        <g className={`${styles.rig} ${styles.whiteTruck}`} data-part="rig">
          <g data-part="tractor">
            <TopTractor />
          </g>
          <g data-part="trailer">
            <TopTrailer />
          </g>
        </g>
      </svg>
    </section>
  );
}
