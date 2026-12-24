import { HAUL, N } from "@/lib/glyphs";

/** Everything the intro animates. GSAP tweens these numbers and `render` draws them. */
export type Scene = {
  /** Zoom. 0: the "n" at rest. 1: its solid part covers the viewport. */
  k: number;
  /** Horizontal compression of the "n". 1: none. */
  squeeze: number;
  /** Position of the words. 1: off screen. 0: touching the "n". */
  away: number;
  /** Extra gap between the words and the "n", in ems of the words. */
  seam: number;
  /** Spread of the ink inside the "n". 0: orange. 1: ink. */
  ink: number;
};

export type SceneElements = {
  n: SVGGElement;
  letter: SVGPathElement;
  bleed: SVGGElement;
  inkLeft: SVGEllipseElement;
  inkRight: SVGEllipseElement;
  haulLeft: SVGPathElement;
  haulRight: SVGPathElement;
};

type Metrics = ReturnType<typeof measure>;

export function measure(vw: number, vh: number) {
  const portrait = vw < vh;
  const rest = Math.min(vw * (portrait ? 0.44 : 0.36), vh * 0.6 * (N.w / N.h)) / N.w;
  // Solid rectangle inside the glyph that will fill the screen: right leg or shoulder.
  // The centre of the letter is an empty counter, so zooming there would never cover.
  const target = portrait ? { x: 622, y: 432, w: 180, h: 350 } : { x: 452, y: 92, w: 210, h: 130 };
  const cover = Math.max(vw / target.w, vh / target.h) * 1.04;
  const half = ((N.w - N.stemX) / 2) * rest;
  const margin = Math.max(16, vw * 0.03);
  const wordEm = Math.min((vw / 2 - half - margin) / 2.02, 571 * rest);
  return { vw, vh, rest, target, cover, half, wordEm, baseline: vh / 2 + (N.h / 2) * rest };
}

export function render(el: SceneElements, m: Metrics, scene: Scene) {
  const { vw, vh, rest, target, cover, half, wordEm, baseline } = m;
  const { k, squeeze, away, seam, ink } = scene;

  // The "n". Exponential scale, so the zoom speed feels constant.
  const s = rest * Math.pow(cover / rest, k);
  const glide = 1 - Math.pow(1 - Math.min(1, k * 1.6), 2);
  // What it loses in width it gains a little in height, from the baseline up.
  const sx = s * squeeze;
  const sy = s * (1 + (1 - squeeze) * 0.35);
  const restX = vw / 2 + (target.x - N.legsX) * rest * squeeze;
  const restY = baseline - (N.h - target.y) * rest * (sy / s);
  const x = restX + (vw / 2 - restX) * glide;
  const y = restY + (vh / 2 - restY) * glide;
  el.n.setAttribute("transform", `translate(${x - target.x * sx} ${y - target.y * sy}) scale(${sx} ${sy})`);

  // The words. Their inner edges are derived from the squeezed letter, so contact is exact.
  const ws = wordEm / HAUL.em;
  // They tuck half a pixel under the "n" so no hairline of sky shows between them.
  const edge = half * squeeze - (seam > 0 ? 0 : 0.5);
  const gap = away * (vw / 2 - half + 8) + seam * wordEm;
  const wordsShown = away < 1 ? "visible" : "hidden";
  el.haulLeft.setAttribute("transform", `translate(${vw / 2 - edge - gap - HAUL.right * ws} ${baseline}) scale(${ws})`);
  el.haulRight.setAttribute("transform", `translate(${vw / 2 + edge + gap - HAUL.left * ws} ${baseline}) scale(${ws})`);
  el.haulLeft.style.visibility = wordsShown;
  el.haulRight.style.visibility = wordsShown;

  // The ink. It enters where each word touches, fills that leg, climbs and meets in the arch.
  const spreading = ink > 0 && ink < 1;
  el.bleed.style.display = spreading ? "" : "none";
  el.letter.style.fill = ink >= 1 ? "var(--c-ink)" : "var(--c-orange)";
  if (spreading) {
    const contactY = N.h - ((HAUL.ascender * ws) / rest) * 0.5;
    const reach = Math.hypot(N.legsX - N.stemX, contactY) * 1.04;
    for (const drop of [el.inkLeft, el.inkRight]) {
      drop.setAttribute("cy", String(contactY));
      drop.setAttribute("rx", String(reach * ink));
      drop.setAttribute("ry", String(reach * (0.35 * Math.min(1, ink * 5) * (1 - ink) + ink)));
    }
  }
}
