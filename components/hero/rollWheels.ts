import { gsap } from "@/lib/motion";
import { TRAILER } from "./Trailer";

/** Turns each trailer's wheels by exactly the distance the trailer has travelled. */
export function rollWheels(trailers: HTMLElement[]) {
  for (const trailer of trailers) {
    const width = trailer.offsetWidth;
    const travelled = Number(gsap.getProperty(trailer, "x")) + (Number(gsap.getProperty(trailer, "xPercent")) / 100) * width;
    const radius = (TRAILER.wheelRadius / TRAILER.length) * width;
    // The mirrored drawing turns the other way.
    const direction = trailer.dataset.hero === "line-2" ? -1 : 1;
    const degrees = (direction * travelled * 180) / (Math.PI * radius);
    trailer.querySelectorAll("[data-wheel]").forEach((wheel) => wheel.setAttribute("transform", `rotate(${degrees.toFixed(2)})`));
  }
}
