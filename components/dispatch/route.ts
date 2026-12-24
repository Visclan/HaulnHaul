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

/** How far along the road a height is reached. The road never climbs, so this has one answer. */
export function lengthAtY(path: SVGPathElement, total: number, y: number) {
  let low = 0;
  let high = total;
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).y < y) low = middle;
    else high = middle;
  }
  return high;
}
