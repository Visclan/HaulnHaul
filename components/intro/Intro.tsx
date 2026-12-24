"use client";

import { useRef } from "react";
import { HAUL_PATH, N, N_PATH } from "@/lib/glyphs";
import { rollWheels } from "@/components/vehicles/rollWheels";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";
import { INTRO_SEEN_KEY } from "./mode";
import { lockPage } from "./lockPage";
import { measure, render, type Scene, type SceneElements } from "./scene";
import styles from "./Intro.module.css";

/** Scroll distances, in viewport heights. */
const ZOOM = 1.2;
const REVEAL = 0.75;

const RESTING: Scene = { k: 0, squeeze: 1, away: 1, seam: 0, ink: 1 };
const OPENING: Scene = { k: 1, squeeze: 1, away: 1, seam: 0, ink: 0 };
const ASSEMBLED: Scene = { k: 0, squeeze: 1, away: 0, seam: 0, ink: 0 };

/**
 * Preloader and scroll blackout (design.md section 8). Wraps the hero, because
 * the hero is the next part of the same scene.
 */
export function Intro({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current!;
      const page = document.documentElement;
      const one = <T extends Element>(name: string) => scope.querySelector<T>(`[data-intro-part="${name}"]`)!;
      const all = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-hero="${name}"]`, scope);

      const stage = one<HTMLElement>("stage");
      const cue = one<HTMLElement>("cue");
      const cueLabel = one<HTMLElement>("cue-label");
      const skip = one<HTMLAnchorElement>("skip");
      const hero = one<HTMLElement>("hero");
      // Everything the visitor must not reach while the preloader plays.
      const beneath = [
        hero,
        ...Array.from(scope.parentElement!.children).filter((el) => el !== scope),
        ...document.querySelectorAll("footer"),
      ] as HTMLElement[];
      const setInert = (inert: boolean) => beneath.forEach((el) => (el.inert = inert));
      const svg: SceneElements = {
        n: one("n"),
        letter: one("letter"),
        bleed: one("bleed"),
        inkLeft: one("ink-left"),
        inkRight: one("ink-right"),
        haulLeft: one("haul-left"),
        haulRight: one("haul-right"),
      };

      const scene: Scene = { ...RESTING };
      let metrics = measure(stage.clientWidth, stage.clientHeight);
      const draw = () => render(svg, metrics, scene);
      const resize = new ResizeObserver(() => {
        metrics = measure(stage.clientWidth, stage.clientHeight);
        draw();
      });

      const mm = gsap.matchMedia();

      // Reduced motion: a still composition that scrolls away normally.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        page.dataset.intro = "still";
        Object.assign(scene, ASSEMBLED);
        resize.observe(stage);
        draw();
        page.dataset.introReady = "";
        return () => resize.disconnect();
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const play = page.dataset.intro === "play";
        if (!play) page.dataset.intro = "rest";
        Object.assign(scene, play ? OPENING : RESTING);
        metrics = measure(stage.clientWidth, stage.clientHeight);
        resize.observe(stage);
        draw();
        page.dataset.introReady = "";

        const height = () => stage.clientHeight;
        const end = () => (ZOOM + REVEAL) * height();

        // Stages 9 and 10. One scrubbed timeline, measured in viewport heights.
        const [first, second] = [all("line-1"), all("line-2")];
        const journey = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => rollWheels([...first, ...second]),
        });
        journey
          .to(cue, { autoAlpha: 0, duration: 0.12 }, 0)
          .fromTo(scene, { k: 0 }, { k: 1, duration: ZOOM - 0.03, onUpdate: draw, immediateRender: false }, 0)
          // The screen is entirely ink here, and so is the hero behind it.
          .set(stage, { visibility: "hidden" }, ZOOM)
          .fromTo(first, { x: () => -1.1 * window.innerWidth }, { x: 0, duration: 0.42, ease: "power3.out" }, ZOOM)
          .fromTo(second, { x: () => 1.1 * window.innerWidth }, { x: 0, duration: 0.42, ease: "power3.out" }, ZOOM)
          .fromTo(all("sky"), { "--rise": 0 }, { "--rise": 1, duration: 0.45, ease: "power2.out" }, ZOOM + 0.06)
          .to({}, { duration: 0.01 }, ZOOM + REVEAL - 0.01);
        // Opacity only, not visibility, so the button can still be reached with Tab.
        all("follow").forEach((item, i) => {
          journey.fromTo(item, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2 }, ZOOM + 0.3 + i * 0.04);
        });

        const scroll = ScrollTrigger.create({
          trigger: scope,
          start: "top top",
          end: () => `+=${end()}`,
          animation: journey,
          scrub: 0.5,
          invalidateOnRefresh: true,
        });
        // A restored scroll position opens in place instead of replaying the zoom.
        if (!play && window.scrollY > 0) {
          journey.progress(Math.min(1, window.scrollY / end()));
          scroll.getTween()?.progress(1);
        }

        const jumpToHero = () => window.scrollTo({ top: end(), behavior: "instant" });

        // Stages 1 to 8.
        let unlock = () => {};
        const finish = () => {
          unlock();
          setInert(false);
          page.dataset.intro = "rest";
          try {
            sessionStorage.setItem(INTRO_SEEN_KEY, "1");
          } catch {}
        };

        const assembly = gsap.timeline({ paused: true, onUpdate: draw, onComplete: finish });
        assembly
          .to(scene, { k: 0, duration: 1.25, ease: "travel" }, 0.3)
          // Both words share one value, so they can never fall out of step.
          .to(scene, { away: 0, duration: 0.65, ease: "impact" }, 1.4)
          .addLabel("contact")
          .to(scene, { squeeze: 0.9, duration: 0.24, ease: "arrive" }, "contact")
          .to(scene, { ink: 1, duration: 0.62, ease: "sine.inOut" }, "contact+=0.03")
          // It swells back as it takes on the ink, with one small settle.
          .to(scene, { squeeze: 1.015, duration: 0.34, ease: "sine.inOut" }, "contact+=0.3")
          .to(scene, { squeeze: 1, duration: 0.26, ease: "sine.inOut" }, "contact+=0.64")
          .to(scene, { seam: 0.04, duration: 0.3, ease: "arrive" }, "contact+=0.64")
          // Time to read the finished name, then they leave the way they came.
          .to(scene, { away: 1, duration: 0.6, ease: "depart" }, "contact+=1.2")
          .fromTo(cueLabel, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, ">");

        if (play) {
          setInert(true);
          gsap.set(cueLabel, { opacity: 0 });
          window.scrollTo(0, 0);
          unlock = lockPage({
            ignore: skip,
            onAttempt: () => {
              const left = assembly.duration() - assembly.time();
              assembly.timeScale(Math.max(assembly.timeScale(), left / 0.8));
            },
          });
          assembly.play(0);
        }

        const onSkip = (event: MouseEvent) => {
          event.preventDefault();
          if (assembly.isActive()) {
            assembly.progress(1);
          }
          jumpToHero();
          journey.progress(1);
          hero.focus({ preventScroll: true });
        };
        // Tabbing into the hero while the "n" or the next scene covers it brings it into view.
        const onFocus = () => {
          if (window.scrollY < end() - 2 || window.scrollY > end() + 0.2 * height()) jumpToHero();
        };
        skip.addEventListener("click", onSkip);
        hero.addEventListener("focusin", onFocus);

        return () => {
          skip.removeEventListener("click", onSkip);
          hero.removeEventListener("focusin", onFocus);
          resize.disconnect();
          unlock();
          setInert(false);
        };
      });

      return () => {
        resize.disconnect();
        delete page.dataset.introReady;
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.root}>
      <a href="#hero" className={styles.skip} data-intro-part="skip" data-surface="ink">
        Skip intro
      </a>
      <div className={styles.stage} data-intro-part="stage" aria-hidden="true">
        <svg className={styles.svg} focusable="false">
          <defs>
            <clipPath id="intro-n">
              <path d={N_PATH} />
            </clipPath>
          </defs>
          <path d={HAUL_PATH} data-intro-part="haul-left" />
          <path d={HAUL_PATH} data-intro-part="haul-right" />
          <g data-intro-part="n">
            <path d={N_PATH} data-intro-part="letter" />
            <g data-intro-part="bleed" clipPath="url(#intro-n)" style={{ display: "none" }}>
              <ellipse cx={N.stemX} data-intro-part="ink-left" />
              <ellipse cx={N.w} data-intro-part="ink-right" />
            </g>
          </g>
        </svg>
        <div className={styles.cue} data-intro-part="cue">
          <p className={styles.cueLabel} data-intro-part="cue-label">
            Scroll
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 2v15M4 11l6 6 6-6" />
            </svg>
          </p>
        </div>
      </div>
      <div className={styles.runway} />
      <div className={styles.track}>
        <div id="hero" tabIndex={-1} className={styles.hero} data-intro-part="hero">
          {children}
        </div>
        <div className={styles.hold} />
      </div>
    </div>
  );
}
