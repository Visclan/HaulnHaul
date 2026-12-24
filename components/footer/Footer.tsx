"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { Brand } from "@/components/vehicles/Brand";
import { DryVan } from "@/components/vehicles/DryVan";
import { Tractor } from "@/components/vehicles/Tractor";
import vehicles from "@/components/vehicles/vehicles.module.css";
import { ROAD, WHEEL_RADIUS } from "@/components/vehicles/Wheel";
import { N_PATH } from "@/lib/glyphs";
import { gsap, useGSAP } from "@/lib/motion";
import { callTo, mailTo, showMissing, site } from "@/lib/site";
import styles from "./Footer.module.css";

const HEADLINE = ["Ready to", "roll?"];

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Partnership", href: `#${site.partnershipId}` },
  { label: "Dispatch services", href: `#${site.dispatchId}` },
  { label: "Our approach", href: `#${site.approachId}` },
  { label: "Contact", href: `#${site.carrierFormId}` },
];

const { email, phone, address } = site.contact;
const CONTACT = [
  { label: "Email", lines: email && [email], href: email && mailTo(email) },
  { label: "Phone", lines: phone && [phone], href: phone && callTo(phone) },
  { label: "Address", lines: address },
].filter(({ lines }) => lines || showMissing);

/** The truck in the units of the "n": the trailer's nose stands behind the right leg. */
const TRUCK = { x: 519, scale: 0.99 };
const GROUND = 611;

/**
 * Section 06, the end of the page. Orange rises with the shoulder of the "n", and the black "n" of
 * the preloader comes up out of the ground, with a truck ready to leave through it.
 */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const footer = root.current!;
      const part = (name: string) => gsap.utils.toArray<HTMLElement>(footer.querySelectorAll(`[data-part="${name}"]`));
      const [field] = part("field");
      const [letter] = part("letter");
      const [truck] = part("truck");
      const [action] = part("action");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const roll = () => {
          const inches = Number(gsap.getProperty(truck, "x")) / TRUCK.scale;
          truck
            .querySelectorAll("[data-wheel]")
            .forEach((wheel) =>
              wheel.setAttribute("transform", `rotate(${(((inches / WHEEL_RADIUS) * 180) / Math.PI).toFixed(1)})`),
            );
        };

        // The orange comes up as the shoulder of the "n" and squares off as it fills the screen.
        gsap.fromTo(
          field,
          { "--shoulder": 1 },
          {
            "--shoulder": 0,
            ease: "none",
            scrollTrigger: { trigger: field, start: "top bottom", end: "top 10%", scrub: true },
          },
        );
        // The "n" rises out of the ground it stands on.
        gsap.fromTo(
          letter,
          { yPercent: 101 },
          {
            yPercent: 0,
            ease: "power1.out",
            scrollTrigger: {
              trigger: field,
              start: "top 60%",
              // Always done before the page ends.
              end: "bottom bottom",
              scrub: true,
            },
          },
        );

        gsap
          .timeline({
            defaults: { duration: 0.8, ease: "arrive" },
            scrollTrigger: { trigger: part("line")[0], start: "top 88%" },
          })
          .from(part("line"), { yPercent: 115, stagger: 0.09 }, 0)
          .from(part("follow"), { y: 24, opacity: 0, ease: "power2.out" }, 0.25)
          // The button couples: the label from the left, the arrow from the right.
          .from(action, { x: -48, opacity: 0 }, 0.4);

        // The truck backs in from the right and stops in the arch.
        const start = () => {
          const box = letter.parentElement!.getBoundingClientRect();
          return ((window.innerWidth - box.left) / box.width) * 714 + 260;
        };
        gsap.from(truck, {
          x: start,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: roll,
          scrollTrigger: { trigger: field, start: "bottom 112%", invalidateOnRefresh: true },
        });

        // Ready to roll: it moves up when the button is about to be pressed.
        const move = (x: number) =>
          contextSafe!(() => {
            if (gsap.isTweening(truck) && Number(gsap.getProperty(truck, "x")) > 1) return;
            gsap.to(truck, { x, duration: 0.8, ease: "arrive", onUpdate: roll, overwrite: true });
          });
        const [ready, rest] = [move(-34), move(0)];
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (fine) {
          action.addEventListener("pointerenter", ready);
          action.addEventListener("pointerleave", rest);
        }
        action.addEventListener("focusin", ready);
        action.addEventListener("focusout", rest);
        return () => {
          action.removeEventListener("pointerenter", ready);
          action.removeEventListener("pointerleave", rest);
          action.removeEventListener("focusin", ready);
          action.removeEventListener("focusout", rest);
        };
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className={styles.footer}>
      <section className={styles.field} data-part="field" data-surface="orange" aria-labelledby="closing-title">
        <h2 id="closing-title" className={styles.headline}>
          {HEADLINE.map((line) => (
            <span key={line} className={styles.mask}>
              <span className={styles.line} data-part="line">
                {line}{" "}
              </span>
            </span>
          ))}
        </h2>
        <div className={styles.invitation}>
          <p className={styles.lead} data-part="follow">
            Let’s take dispatch off your plate. You focus on the miles. We’ll help handle the loads.
          </p>
          <div className={styles.action} data-part="action">
            <Button href={`#${site.carrierFormId}`} size="large">
              Let’s talk dispatch
            </Button>
          </div>
        </div>
        <div className={styles.window} aria-hidden="true">
          <svg viewBox={`90 0 624 ${GROUND}`} className={`${styles.scene} ${vehicles.white}`}>
            {/* Stands on the ground, behind the "n". */}
            <g data-part="truck">
              <g transform={`translate(${TRUCK.x} ${GROUND - ROAD * TRUCK.scale}) scale(${TRUCK.scale})`}>
                <Tractor />
                <DryVan />
                <Brand x={-97} y={86} width={55.7} />
              </g>
            </g>
            <path d={N_PATH} className={styles.letter} data-part="letter" />
          </svg>
        </div>
      </section>

      <div className={styles.ground} data-surface="ink">
        <div className={styles.about}>
          <a href="#top" className={styles.home} aria-label="HaulnHaul home">
            <Wordmark className={styles.wordmark} />
          </a>
          <p className={styles.description}>
            Freight dispatch support for carriers. You run the truck, we line up the loads.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={styles.link}>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {CONTACT.length > 0 && (
          <address className={styles.contact}>
            <dl>
              {CONTACT.map(({ label, lines, href }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {!lines ? (
                      <span className={styles.missing}>To be added</span>
                    ) : href ? (
                      <a href={href} className={styles.link}>
                        <span>{lines}</span>
                      </a>
                    ) : (
                      lines.map((line) => (
                        <span key={line} className={styles.addressLine}>
                          {line}{" "}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </address>
        )}

        <div className={styles.legal}>
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          {site.social.length > 0 && (
            <ul className={styles.social}>
              {site.social.map(({ name, href }) => (
                <li key={name}>
                  <a href={href} className={styles.link}>
                    <span>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
