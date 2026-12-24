import { gsap } from "@/lib/motion";
import { TRUCK } from "./TopTruck";

export type Point = { x: number; y: number };

const point = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A road through the given points: straight runs joined by round bends. */
export function roadPath(points: Point[], radius: number) {
  let d = `M${point(points[0].x, points[0].y)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
    const before = Math.hypot(b.x - a.x, b.y - a.y);
    const after = Math.hypot(c.x - b.x, c.y - b.y);
    const u = { x: (b.x - a.x) / before, y: (b.y - a.y) / before };
    const v = { x: (c.x - b.x) / after, y: (c.y - b.y) / after };
    const turn = u.x * v.y - u.y * v.x;
    if (Math.abs(turn) < 0.01) continue;
    const r = Math.min(radius, before / 2, after / 2);
    d += `L${point(b.x - u.x * r, b.y - u.y * r)}A${r} ${r} 0 0 ${turn > 0 ? 1 : 0} ${point(b.x + v.x * r, b.y + v.y * r)}`;
  }
  const last = points[points.length - 1];
  return `${d}L${point(last.x, last.y)}`;
}

/** The road and its truck, as drawn by RoadMap and RoadTruck inside `scope`. */
export function createRoad(scope: ParentNode) {
  const one = <T extends Element>(name: string) => scope.querySelector<T>(`[data-road="${name}"]`)!;
  const route = one<SVGPathElement>("route");
  const lines = [one<SVGPathElement>("ahead"), route, one<SVGPathElement>("centre")];
  const rig = one<SVGGElement>("rig");
  const tractor = one<SVGGElement>("tractor");
  const trailer = one<SVGGElement>("trailer");
  const markers = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll("[data-road='marker']"));
  let total = 0;
  let scale = 1;
  let reached: number[] = [];

  const place = (el: SVGGElement, at: DOMPoint, from: DOMPoint, to: DOMPoint) => {
    const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
    el.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${angle}) scale(${scale})`);
  };

  /** How far along the road a point on it lies: a coarse look, then a fine one. */
  const lengthAt = (point: Point) => {
    let best = 0;
    for (let step = total / 200, from = 0, to = total; step > 0.2; step /= 20) {
      let nearest = Infinity;
      for (let at = from; at <= to; at += step) {
        const p = route.getPointAtLength(at);
        const distance = Math.hypot(p.x - point.x, p.y - point.y);
        if (distance < nearest) [nearest, best] = [distance, at];
      }
      from = Math.max(0, best - step);
      to = Math.min(total, best + step);
    }
    return best;
  };

  return {
    markers,
    /** Length of the road. Zero until it is laid. */
    get total() {
      return total;
    },
    /** How far along the road each marker is. */
    get reached() {
      return reached;
    },
    /** How far past the edge of the page the road must run for the truck to leave it. */
    get beyond() {
      return (TRUCK.nose + TRUCK.tail) * scale;
    },
    /** Reads the road's width. Call before using `beyond` or `lay`. */
    measure() {
      scale = (parseFloat(getComputedStyle(route).strokeWidth) * 0.68) / TRUCK.width;
    },
    lay(points: Point[], bend: number, stops: Point[]) {
      const d = roadPath(points, bend);
      lines.forEach((path) => path.setAttribute("d", d));
      total = route.getTotalLength();
      reached = stops.map(lengthAt);
      route.style.strokeDasharray = `${total}`;
    },
    /** Lays the orange as far as `distance` and puts the truck's kingpin there. */
    drive(distance: number, truckAt = distance) {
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
    },
  };
}
