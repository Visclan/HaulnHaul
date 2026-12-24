import { gsap } from "@/lib/motion";
import { TRAILER } from "./Trailer";
import { WHEEL_RADIUS } from "./Wheel";

/** Turns each rig's wheels by exactly the distance it has travelled. */
export function rollWheels(trailers: HTMLElement[]) {
  for (const trailer of trailers) {
    const width = trailer.offsetWidth;
    const travelled = Number(gsap.getProperty(trailer, "x")) + (Number(gsap.getProperty(trailer, "xPercent")) / 100) * width;
    const radius = (WHEEL_RADIUS / TRAILER.length) * width;
    // The mirrored drawing turns the other way.
    const direction = trailer.querySelector("[data-mirrored=true]") ? -1 : 1;
    const degrees = (direction * travelled * 180) / (Math.PI * radius);
    trailer.querySelectorAll("[data-wheel]").forEach((wheel) => wheel.setAttribute("transform", `rotate(${degrees.toFixed(2)})`));
  }
}
