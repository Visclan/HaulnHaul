import { gsap } from "@/lib/motion";
import { WHEEL_RADIUS } from "./Wheel";

/** Turns each vehicle's wheels by exactly the distance it has travelled. The element's data-length is its width in inches. */
export function rollWheels(vehicles: HTMLElement[]) {
  for (const vehicle of vehicles) {
    const width = vehicle.offsetWidth;
    const travelled =
      Number(gsap.getProperty(vehicle, "x")) + (Number(gsap.getProperty(vehicle, "xPercent")) / 100) * width;
    const radius = (WHEEL_RADIUS / Number(vehicle.dataset.length)) * width;
    // The mirrored drawing turns the other way.
    const direction = vehicle.querySelector("[data-mirrored=true]") ? -1 : 1;
    const degrees = (direction * travelled * 180) / (Math.PI * radius);
    vehicle
      .querySelectorAll("[data-wheel]")
      .forEach((wheel) => wheel.setAttribute("transform", `rotate(${degrees.toFixed(2)})`));
  }
}
