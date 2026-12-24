# HaulnHaul Design System

This is the single source of truth for how the HaulnHaul website looks, moves and behaves. Read it before building or changing any section. When a decision is not covered here, choose consistency, clarity, brand identity and performance over extra visual complexity.

**Status:** version 1.0, approved by the owner on 24 December 2026.

**How to read the rules:** "Must" and "never" are fixed. "Default" means use this unless the section's concept gives a reason not to. Items marked **Proposed** are choices this document makes on the owner's behalf and are listed in [section 17](#17-open-decisions-and-missing-facts).

## Contents

1. [Brand and concept](#1-brand-and-concept)
2. [Visual direction](#2-visual-direction)
3. [Color](#3-color)
4. [Typography](#4-typography)
5. [The "n" and the wordmark](#5-the-n-and-the-wordmark)
6. [Layout and spacing](#6-layout-and-spacing)
7. [Motion](#7-motion)
8. [Signature preloader](#8-signature-preloader)
9. [Images](#9-images)
10. [Components](#10-components)
11. [Content and conversion](#11-content-and-conversion)
12. [Responsive behavior](#12-responsive-behavior)
13. [Accessibility](#13-accessibility)
14. [Technical and performance rules](#14-technical-and-performance-rules)
15. [Consistency rules](#15-consistency-rules)
16. [Section workflow](#16-section-workflow)
17. [Open decisions and missing facts](#17-open-decisions-and-missing-facts)
18. [Token reference](#18-token-reference)

---

## 1. Brand and concept

HaulnHaul is a logistics and dispatch company working in transportation, freight dispatch and trucking services. The site must communicate reliability, movement, efficiency and operational excellence.

| The brand is | On the site, that means |
|---|---|
| Bold and confident | One very large idea per screen. Short headlines. Solid color. |
| Professional and trustworthy | Specific, verifiable statements. Clear contact routes. Nothing broken or vague. |
| Modern and forward-thinking | Crisp geometry, real type hierarchy, no trucking-template clichés. |
| Energetic and dynamic | Motion with direction and weight, used at chosen moments. |
| Creative and expressive | Each section has its own composition. |
| Approachable but sophisticated | Plain language set with editorial care. |

### The concept: the coupling

A tractor and a trailer do nothing apart. Coupled, they move freight. The name works the same way: two "Haul"s joined by one "n". In the preloader they press into the "n" and lock.

That single idea drives the system:

- **Elements arrive, meet and lock.** They travel along a clear axis and stop with weight. They do not float, wobble or fade in from nowhere.
- **The "n" is the coupling.** It joins words, surfaces and scenes. It is the only brand symbol the site needs.
- **Parts sit flush.** Buttons, images and color fields meet edge to edge or across a precise 3px seam.

### What to avoid

- Stock trucking tropes: chrome, flames, flags, diamond plate, speed lines, tire tracks, map pins used as decoration.
- Template patterns: a centered headline over a dimmed truck photo, a row of three icon cards, a logo strip with no real clients.
- Generic technology styling: glowing blobs, glass panels, gradient text, floating mock dashboards.
- Decoration that carries no meaning: random numbers, coordinates, crosshairs, barcodes and tiny labels above every heading.

---

## 2. Visual direction

| Pillar | Default behavior | Limit |
|---|---|---|
| **Bold minimalism** | One dominant element per viewport, usually type. At least 40% of a desktop section is empty space. | If two elements compete for first read, reduce one. |
| **Kinetic design** | Motion explains arrival, sequence or connection. | One major cinematic sequence for every three or four sections. |
| **Editorial art direction** | Off-center compositions, hard crops, extreme scale differences. | Reading order must be obvious without animation. |

### The shape language

All shapes come from the "n". Its outline has square corners, one large rounded shoulder at the upper right, and a square spur at the upper left.

| Shape | Construction | Use |
|---|---|---|
| **Block** | Square corners | Default for everything: images, fields, panels |
| **Shoulder** | Rounded upper-right corner only: `border-radius: 0 R 0 0` | One featured image, panel or button end per composition |
| **Arch** | The counter of the "n": two rounded top corners, flat base | A rare image window or section entrance |
| **Glyph** | The actual "n" path | Preloader, wordmark and at most one large crop per page |

Never round all four corners, use pill shapes, or add drop shadows. Depth comes from overlap, scale and color.

### Character without inconsistency

Vary these between sections: composition, surface color, scale of type, image crop and motion level. Never vary these: fonts, palette, gutters, corner logic, button design and easing.

---

## 3. Color

### Brand colors

| Token | Hex | Role |
|---|---|---|
| `--c-orange` | `#FF6B2C` | Brand signature. Primary actions, the "n", full-color moments. |
| `--c-sky` | `#65C7E8` | Counterweight to orange. Backgrounds and open space. |
| `--c-ink` | `#101010` | Type, dark surfaces, major transitions. |
| `--c-white` | `#FFFFFF` | Primary light surface. |
| `--c-bone` | `#F4F3EF` | Alternative light surface. |

### Supporting neutrals

These are functional tints of ink and bone, not new brand colors.

| Token | Hex | Role |
|---|---|---|
| `--c-ink-raised` | `#1C1C1C` | Raised panel on ink |
| `--c-ink-muted` | `#55534E` | Secondary text on white or bone |
| `--c-bone-muted` | `#B8B6B0` | Secondary text on ink |
| `--c-control` | `#777570` | Input borders and meaningful icons on white, bone or ink |
| `--c-rule` | `#D9D7D0` | Decorative divider on light surfaces |
| `--c-rule-dark` | `#3A3A38` | Decorative divider on ink |
| `--c-error` | `#B3261E` | Form errors only, on white or bone, always with an icon and text |

### Contrast: what may sit on what

Ratios are calculated with the WCAG 2 formula. Body text needs 4.5:1. Large text and interface parts need 3:1.

| Foreground | White | Bone | Orange | Sky | Ink |
|---|---|---|---|---|---|
| **Ink** | 19.03 ✓ | 17.14 ✓ | 6.70 ✓ | 9.87 ✓ | – |
| **White** | – | – | 2.84 ✗ | 1.93 ✗ | 19.03 ✓ |
| **Orange** | 2.84 ✗ | 2.56 ✗ | – | 1.47 ✗ | 6.70 ✓ |
| **Sky** | 1.93 ✗ | 1.74 ✗ | 1.47 ✗ | – | 9.87 ✓ |
| **Ink muted** | 7.68 ✓ | 6.92 ✓ | 2.70 ✗ | 3.98 ✗ | – |
| **Bone muted** | – | – | – | – | 9.38 ✓ |
| **Control** | 4.60 ✓ | 4.15 (parts only) | – | – | 4.13 (parts only) |
| **Error** | 6.54 ✓ | 5.89 ✓ | – | – | – |

The rules that follow from this:

1. **Text on orange or sky is always ink.** White text on orange is never allowed, including on buttons.
2. **Orange text is allowed only on ink.** To emphasize a word on a light surface, set ink text on an orange block.
3. The orange "n" in the wordmark is exempt as part of a logo. The wordmark always has an accessible name.
4. Orange on sky appears only at very large sizes or on decorative details: the preloader "n", the orange hero trailer (whose lettering is ink), and the numbers and truck cabs in section 02. Never use it for reading text.

### Surfaces

Every section declares one surface. Components read the surface tokens, so they adapt without custom colors.

| Surface | Background | Text | Secondary text | Primary button | Focus ring |
|---|---|---|---|---|---|
| `white` | White | Ink | Ink muted | Orange, ink label | Ink |
| `bone` | Bone | Ink | Ink muted | Orange, ink label | Ink |
| `ink` | Ink | White | Bone muted | Orange, ink label | White |
| `orange` | Orange | Ink | Ink | Ink, white label | Ink |
| `sky` | Sky | Ink | Ink | Ink, white label | Ink |

### Proportion and rhythm

- Across a full page, aim for roughly 60% white and bone, 20% ink, 10% orange and 10% sky.
- Orange must be visible somewhere in most viewports, even if only in the button. Orange that fills a viewport is an event: use it once or twice per page, including the preloader.
- Never place two full orange or full sky sections next to each other. Direct orange-to-sky boundaries belong to the preloader.
- No gradients. The one exception is a plain ink scrim over a photograph when text legibility needs it.
- Color transitions between sections happen by a hard edge or a moving solid surface, not a slow blend through muddy intermediate colors.

---

## 4. Typography

Two families, no exceptions. **Proposed.**

| Role | Family | Weights | Why |
|---|---|---|---|
| Display | **Funnel Display** | 700, 800 | Heavy, wide and engineered. Its "n" has a square spur that reads like a hitch, so the brand letter is distinctive in every headline. |
| Text and interface | **Geist** | 400, 500, 600 | Neutral, precise and readable at small sizes. |

Both are open-source variable fonts under the SIL Open Font License. Self-host them. Fallback stack: `Arial, sans-serif`, with metric overrides so that loading causes no layout shift.

### Scale

Sizes are fluid between 360px and 1440px viewports.

| Token | Size, small to large | Family and weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `--t-mega` | 72 to 232px | Display 800 | 0.84 | -0.045em | One short word or number. Once per page at most. |
| `--t-display-1` | 52 to 136px | Display 800 | 0.90 | -0.035em | Hero and major statements |
| `--t-display-2` | 42 to 96px | Display 800 | 0.94 | -0.035em | Section headline, default |
| `--t-h1` | 34 to 64px | Display 700 | 1.00 | -0.03em | Quieter section headline, inner page title |
| `--t-h2` | 28 to 44px | Display 700 | 1.08 | -0.02em | Subsection, service name |
| `--t-h3` | 22 to 28px | Geist 600 | 1.20 | -0.01em | Item title |
| `--t-lead` | 19 to 24px | Geist 400 | 1.40 | -0.005em | Intro paragraph |
| `--t-body` | 17 to 18px | Geist 400 | 1.60 | 0 | Default text |
| `--t-ui` | 16px | Geist 500 or 600 | 1.25 | 0 | Buttons, navigation, inputs |
| `--t-small` | 14px | Geist 400 or 500 | 1.45 | 0 | Captions, legal, helper text. Nothing smaller. |

The token names describe appearance, not HTML level. Choose `h1` to `h6` by document structure.

### Setting rules

- Sentence case everywhere. Reserve capitals for real abbreviations such as MC, DOT and FTL.
- Headlines run two to eight words and at most three lines on desktop, four on mobile. Use `text-wrap: balance`.
- Body copy measures 45 to 70 characters per line. Use `text-wrap: pretty`.
- Default alignment is left. Center only a single short statement that owns the whole viewport.
- Skip at least two steps between the headline and the text beside it. A `display-2` headline sits with `lead` or `body`, not with `h2`.
- Do not put a small label above every heading. Use one only when it adds information the heading lacks.
- Use tabular figures (`font-variant-numeric: tabular-nums`) for metrics, tables and counters.
- At display sizes, check that descenders do not collide with ascenders on the next line. Fix the line break first, then the line height.
- If a long word overflows on a 320px screen, rewrite the headline or step down one token. Do not hyphenate headlines.

---

## 5. The "n" and the wordmark

### The master glyph

This path is the outline of the lowercase "n" in Funnel Display ExtraBold. It is the only permitted drawing of the brand "n". Do not redraw it, use another font's "n" in its place, stretch it at rest, outline it, rotate it or add effects.

```svg
<svg viewBox="0 0 714 611" aria-hidden="true">
  <path fill="currentColor" d="M90 611V191H0V11H184V111H226Q262 59 314.5 29.5Q367 0 449 0Q577 0 645.5 69Q714 138 714 254V611H530V290Q530 228 497.5 196Q465 164 402 164Q339 164 306.5 196Q274 228 274 290V611Z"/>
</svg>
```

**Proposed:** no existing logo file has been supplied. If HaulnHaul already has a drawn logo, its "n" replaces this path, and the geometry in section 8 must be measured again.

### The wordmark

- Written `HaulnHaul`: capital H, lowercase n, no spaces, in text and in the logo.
- Set in Funnel Display 800 with -0.045em tracking. All letters share one baseline and one size.
- On white, bone and ink, the "n" is orange and both "Haul"s take the text color.
- On orange and sky, the whole wordmark is ink.
- Clear space on every side equals the height of the "n". Minimum width is 96px.
- When space is tighter than that, use the "n" alone inside a square block.
- Export the wordmark as SVG paths, not live text. Give its link the name "HaulnHaul home".

### Keeping the "n" special

The letter keeps its shape throughout the site because every headline uses the same font. Its *color* is what marks it as the brand. So:

- Color an "n" orange only inside the wordmark, never inside ordinary headlines.
- Beyond the wordmark, allow one large graphic "n" per page, cropped hard or used as an image window.
- Do not turn it into a pattern, a bullet or a loading spinner.

---

## 6. Layout and spacing

### Grid

| Range | Name | Columns | Column gap | Gutter |
|---|---|---|---|---|
| 0 to 767px | Mobile | 4 | 16px | 20px and up |
| 768 to 1199px | Tablet | 8 | 24px | about 40 to 60px |
| 1200 to 1919px | Desktop | 12 | 32px | about 60 to 72px |
| 1920px and up | Large desktop | 12 | 32px | Grows so content stays within 1680px |

The gutter is always `--gutter`. The content maximum is 1680px, and running text never spans it. Full-bleed color and images may ignore the container, but the text over them aligns to the grid.

### Spacing tokens

| Token | Value | Typical use |
|---|---|---|
| `--s-1` | 4px | Icon to text |
| `--s-2` | 8px | Label to field |
| `--s-3` | 12px | Tight group |
| `--s-4` | 16px | Default inner gap |
| `--s-5` | 24px | Paragraph to action |
| `--s-6` | 32px | Group to group |
| `--s-7` | 48px | Block to block |
| `--s-8` | 64px | Large block |
| `--s-9` | 96px | Major separation |
| `--space-stack` | 32 to 72px, fluid | Headline to section content |
| `--space-section-tight` | 56 to 112px, fluid | Compact section padding |
| `--space-section` | 88 to 192px, fluid | Default section padding |

Never invent a one-off margin. If no token fits, the composition is probably wrong. Exceptions are the 3px coupling seam and optical alignment of oversized type, which may shift by up to 0.06em so its stem meets the grid line.

### Composition

Pick a composition for each section and do not use the same one in consecutive sections.

| Composition | Desktop columns | Good for |
|---|---|---|
| **Offset statement** | Headline 1–9, text 8–12 on a lower row | Value proposition |
| **Hard split** | 7 and 5, or 5 and 7, full height | Image with argument |
| **Ledger** | Full-width rows with dividers, name left, detail right | Services, process |
| **Overlap** | Image 5–12, headline 1–8 crossing its edge | Editorial moment |
| **Full field** | One surface, one sentence, one action | Conversion, transition |
| **Strip** | Edge-to-edge image, short caption on the grid | Pause between dense sections |

Asymmetry must be anchored: every off-center element still starts or ends on a column line, and at least two elements in the section share an edge. Text that overlaps an image must pass contrast everywhere it crosses.

Sections take the height that their content needs. Use a full-viewport section only when a single idea deserves it, and use `min-height`, never a fixed height.

---

## 7. Motion

GSAP with ScrollTrigger is the motion engine. CSS handles simple hover, focus and state changes.

### Character

Motion follows the behavior of loaded weight: it takes effort to start, moves steadily and settles without bouncing. Movement mostly travels horizontally, because freight does. Vertical movement belongs to text reveals.

### Tokens

| Token | Value | Use |
|---|---|---|
| `--d-instant` | 120ms | Press feedback |
| `--d-fast` | 220ms | Hover, focus, small state changes |
| `--d-base` | 450ms | Menus, form states, image hover |
| `--d-slow` | 800ms | Section entrances, text reveals |
| `--d-cinematic` | 1200ms | Large surfaces, preloader stages |

| Name | Curve | Use |
|---|---|---|
| **arrive** | `cubic-bezier(0.16, 1, 0.3, 1)` | Anything entering or responding |
| **travel** | `cubic-bezier(0.76, 0, 0.24, 1)` | Moving from one place to another |
| **depart** | `cubic-bezier(0.7, 0, 0.84, 0)` | Leaving the screen |
| **linear** | none | Scroll-linked movement only |

Register the same curves in GSAP with `CustomEase` under the same names. Never use bounce, elastic or back eases.

### Motion levels

Every section is assigned one level before it is built.

| Level | What happens | Share of sections |
|---|---|---|
| **0. Static** | Nothing moves. The composition does the work. | About 25% |
| **1. Entrance** | One reveal of headline and content, once | About 40% |
| **2. Interactive** | The section responds to pointer, focus or tap | About 20% |
| **3. Cinematic** | Pinned or scroll-linked sequence | About 15%. Never two in a row. |

### Standard patterns

| Pattern | Specification |
|---|---|
| **Headline reveal** | Split into lines or words with GSAP `SplitText`. Each unit rises from `yPercent: 105` inside a clipped mask. Duration slow, ease arrive, stagger 70ms per line or 35ms per word. Total under 1.2s. |
| **Character reveal** | Only for words of up to 10 letters at `mega` or `display-1`. Stagger 20ms. |
| **Content follow** | Text and actions move 24px and fade in, starting 150ms after the headline begins. |
| **Image reveal** | A `clip-path` opens along one axis while the image settles from scale 1.08 to 1. Duration cinematic, ease travel. |
| **Coupling** | Two elements slide in from opposite sides, meet at a seam and stop together. Duration slow, ease arrive. |
| **Parallax** | Images only, inside their frame, at most 8% of the frame height. Never on body text. |
| **Surface change** | The next solid surface slides over the previous one. Scroll-linked, no color blending. |
| **Pinned story** | At most 200% of viewport height in scroll distance, with a clear beginning, middle and end. |
| **Magnetic pull** | Primary button in a hero or full field only. At most 8px, fine pointers only. |

### Rules

1. Entrances trigger once when the element's top reaches 80% of the viewport height. They do not replay on scrolling back.
2. Only one thing leads at a time. At most three groups animate together.
3. Keep native scrolling. Do not add smooth-scroll libraries, scroll snapping between sections or altered scroll speed.
4. Animate `transform`, `opacity` and `clip-path`. Do not animate layout properties.
5. Text that is visible on first load must not wait for an animation beyond the preloader.
6. Counting numbers up is off by default. Show the real figure in the HTML.
7. Nothing loops forever unless it can be paused.

---

## 8. Signature preloader

The preloader is a central brand interaction. **Its ten stages and their order are fixed.** Timings and measurements below are tuning values.

### Sequence

Stages 1 to 8 play automatically in about 3.9 seconds. Stages 9 and 10 belong to the visitor's scroll.

| # | Fixed event | Start | Duration | Ease | Implementation |
|---|---|---|---|---|---|
| 1 | Orange fills the viewport | 0.00s | 0.30s hold | – | The orange is the "n" itself, scaled until its solid part covers the screen |
| 2 | The orange scales down to reveal a massive lowercase "n" | 0.30s | 1.25s | travel | `k` goes from 1 to 0 |
| 3 | The background becomes sky blue | 0.30s | Set at once | – | The background is hidden behind the "n" when it changes, so sky appears as the letter shrinks |
| 4 | One black "Haul" enters from the left, the other from the right | 1.40s | 0.65s | impact | One shared value drives both, so they mirror each other exactly. They are still moving when they hit. |
| 5 | Both press against the orange "n" | 2.05s | 0.24s | arrive | Words stay in contact as `squeeze` goes from 1 to 0.90. The letter grows slightly taller as it narrows. |
| 6 | The "n" absorbs the black | 2.08s | 0.62s | – | Ink enters where each word touches, fills that leg, climbs and meets in the arch. Meanwhile `squeeze` returns through 1.015 to 1. The words then recoil by 0.04em so that a sliver of sky separates the three shapes. |
| 7 | Both words slide away | 3.25s | 0.60s | depart | They leave the way they came |
| 8 | The black "n" remains | 3.85s | – | – | A quiet "Scroll" cue appears |
| 9 | On scroll, the same "n" grows until black covers the viewport | Scroll | 120% of viewport height | linear | `k` goes from 0 to 1, scrubbed |
| 10 | Black reveals the hero | Scroll | Next 75% | – | The hero already sits beneath on the same ink. The stage is hidden when the screen is entirely ink, then the hero content enters while the hero holds still. |

**impact** is `cubic-bezier(0.55, 0, 0.75, 0.65)`. It is used only here, because the collision needs momentum left at the moment of contact.

**Consequence for the hero:** its opening surface must be ink `#101010`. It may change afterwards.

### One "n", start to finish

- A single `<path>` in one inline, full-viewport SVG plays every stage. It is never swapped, duplicated or covered by a rectangle that imitates it.
- Its fill changes from orange to ink once, in stage 6. While the ink spreads, two shapes clipped to the same path draw it inside the letter.
- The two "Haul"s use Funnel Display 800 at -0.045em, converted to paths in the same SVG. This removes any dependence on font loading.

### Geometry

The centre of the "n" is an empty counter, so **scaling from the centre never fills the screen**. The background would show through the opening forever. The zoom must aim at a solid part of the letter:

| Viewport | Target, in glyph units | Solid rectangle around it |
|---|---|---|
| Landscape or square | Shoulder, (452, 92) | 210 × 130 |
| Portrait | Right leg, (622, 432) | 180 × 350 |

As the letter grows, the target glides to the middle of the viewport. The letter's legs, not its full outline, are centered at rest. The left "Haul" tucks under the spur and touches the stem.

```js
const N = { w: 714, h: 611, stemX: 90, legsX: 402 };
function measureN(vw, vh) {
  const portrait = vw < vh;
  const s0 = Math.min(vw * (portrait ? 0.44 : 0.36), vh * 0.6 * (N.w / N.h)) / N.w; // rest scale
  // Solid rectangle inside the glyph that will fill the screen: right leg or shoulder
  const a = portrait ? { x: 622, y: 432, w: 180, h: 350 } : { x: 452, y: 92, w: 210, h: 130 };
  const cover = Math.max(vw / a.w, vh / a.h) * 1.04;
  return { s0, cover, a };
}
// k: 0 = at rest, 1 = covers the viewport. squeeze: 1 = normal, 0.92 = pressed
function placeN(el, vw, vh, k, squeeze = 1) {
  const { s0, cover, a } = measureN(vw, vh);
  const s = s0 * Math.pow(cover / s0, k);             // exponential, so the zoom speed feels constant
  const glide = 1 - Math.pow(1 - Math.min(1, k * 1.6), 2);
  const restX = vw / 2 + (a.x - N.legsX) * s0 * squeeze;
  const restY = vh / 2 + (a.y - N.h / 2) * s0;
  const x = restX + (vw / 2 - restX) * glide;
  const y = restY + (vh / 2 - restY) * glide;
  el.setAttribute('transform',
    `translate(${x - a.x * s * squeeze} ${y - a.y * s}) scale(${s * squeeze} ${s})`);
}
function measureWords(vw, vh, gutter, squeeze = 1) {
  const { s0 } = measureN(vw, vh);
  const half = ((N.w - N.stemX) / 2) * s0 * squeeze;  // centre of screen to the edge each word touches
  const fontSize = Math.min((vw / 2 - half - gutter) / 2.02, 571 * s0);
  return { fontSize, leftInkRight: vw / 2 - half, rightInkLeft: vw / 2 + half, baseline: vh / 2 + (N.h / 2) * s0 };
}
```

The site version is in `components/intro/scene.ts`, which adds the vertical give and the ink. In Chromium, the black "n" covered every pixel at 320×568, 390×844, 844×390, 820×1180, 1024×768, 1440×900 and 2560×1080.

### Build requirements

- Drive `k`, `squeeze` and the word offsets with GSAP timelines that call `placeN` in `onUpdate`. Use one timeline for stages 1 to 8 and a separate scrubbed ScrollTrigger for 9 and 10.
- Write the transform to the SVG group's attribute. Do not scale the SVG with a CSS transform or add `will-change`, because the enlarged letter can turn blurry.
- Recalculate on resize and orientation change while keeping the current progress. Ignore height changes caused by a mobile address bar.
- Size the stage with `100lvh` so that browser bars never expose an edge.
- Render the first frame, solid orange, on the server so there is no white flash or jump.

### Behavior

- **Lock the page only while stages 1 to 7 play.** The page beneath cannot be scrolled or used during that time. Always restore scrolling at stage 8, including if the animation fails.
- **Never trap the visitor.** A scroll attempt, tap or key press during stages 1 to 7 speeds the timeline to stage 8 within 0.8s, so the collision is still seen.
- Provide a "Skip intro" link as the first focusable element. It moves focus to the hero.
- The preloader is not tied to asset loading and must never wait for the network.
- **Proposed:** it plays in full on the first homepage visit in a browser session. Later visits in that session open at stage 8, so the scroll interaction remains.
- Links to a section, restored scroll positions and all other pages bypass it.
- With JavaScript off or failed, the hero is shown directly.
- Scrolling back up returns to the black "n" on sky. Stages 1 to 7 do not replay.

### Reduced motion

With `prefers-reduced-motion: reduce`, there is no scaling, sliding or pinning. The first panel is a still, one-viewport composition: sky background, ink "Haul"s and orange "n" in their locked position. It scrolls away normally to the ink hero.

---

## 9. Images

### Subject and tone

Show freight work as it is: modern semi-trucks, highways and distance, drivers and dispatchers at work, docks, warehouses and infrastructure. People should be occupied, not posing. The feeling is cinematic and calm, with real weather, early or late light, and strong direction.

Avoid handshakes, headsets with fixed smiles, trucks on white backgrounds, sunset lens flare, collages and composite globes. Do not use images that show another carrier's branding. Never present stock or generated people as HaulnHaul staff, drivers or customers.

### Treatment

- **Crop with intent.** Go very wide or very close. Let a trailer leave the frame. Leave space where the truck is heading.
- **Grade consistently.** Natural color, slightly lowered saturation, firm blacks, neutral whites. Existing orange and blue in a scene are welcome. Never tint a photo with a brand-color overlay.
- **One image leads.** Use one strong photograph rather than a grid of average ones.
- **Combine with purpose.** Type may cross an image edge, or an image may sit in a shoulder or arch shape. Do not stack all of these at once.

| Ratio | Use |
|---|---|
| 21:9 | Strip on desktop. Becomes 4:5 on mobile. |
| 16:9 | Landscape scene |
| 3:2 | Default editorial image |
| 4:5 | Portrait, mobile lead image |
| 1:1 | Detail |

### Delivery

- Source files at least 2400px wide for full-bleed use. Serve AVIF or WebP through the framework's image component with correct `sizes`.
- Set dimensions or an aspect ratio on every image. Supply a separate mobile crop when the subject would be lost.
- Record the source and license of each asset. Alt text describes what matters in the image. Decorative images use empty alt text.
- Video is muted, under 12 seconds, has a poster image and a pause control, and never carries essential information.
- If no suitable image exists, use typography and color. Do not fill space with an illustration.

Icons are rare and functional: arrows, menu, close, phone, email, status. Draw them on a 20px grid with a 2px square-ended stroke.

---

## 10. Components

These are specifications, not permission to build. A component is built when a requested section first needs it, then reused.

### Buttons

The button is a small coupling: a label block and an arrow block separated by a 3px seam.

| Property | Value |
|---|---|
| Height | 56px default, 48px compact |
| Label | Geist 600, 16px, sentence case, 26px side padding |
| Arrow block | Square, matching the height, with an 18px shoulder at the upper right |
| Primary | Orange with ink label on white, bone and ink. Ink with white label on orange and sky. |
| Large | 72px tall, 64px on phones, with an `h3` size label. Only beside display type in a closing call to action. |
| Secondary | Text-color 2px outline, no fill, no arrow block |
| Text link | Text color, 2px underline, 4px offset |

| State | Behavior |
|---|---|
| Hover | The seam closes to 0 and the arrow moves 4px right. Fast, arrive. |
| Pressed | The whole button compresses to 98% width. Instant. |
| Focus | 3px ring, 3px offset, in the surface's focus color |
| Loading | Label becomes "Sending…", the width stays fixed, repeat clicks are blocked |
| Disabled | Avoid. Let people submit, then explain what is missing. |

Labels name the action, for example "Talk to dispatch". Never "Learn more" or "Submit". Use one primary button per section.

### Navigation

- **Desktop:** 80px tall, wordmark left, at most five links, one primary button right, aligned to the page grid. No floating pill.
- It is transparent over the first surface, then takes a solid surface color. It hides on scrolling down and returns on scrolling up. It never hides while it contains focus.
- Link hover draws a 2px line from left to right. The current page keeps the line and uses `aria-current`.
- It is not shown during preloader stages 1 to 9. The skip link remains available.

### Mobile navigation

- 64px bar with the wordmark and a 48px menu button labeled "Menu" and "Close" in words.
- Opens a full-screen ink panel that slides from the right. Links use `h1` size with at least 56px row height. Phone and primary action sit at the bottom, within thumb reach.
- Focus moves into the panel, stays there, and returns to the button on close. Escape closes it. The page behind does not scroll.

### Section heading

A headline, optional lead text and an optional action. The lead sits on an offset column on desktop and under the headline on mobile. It shares a column edge with the content below.

### Services

The default is the **ledger**: full-width rows divided by a rule, with the service name in `h2` and a plain explanation beside it. On hover or focus a row takes a solid surface color and may reveal an image. On touch, all information is visible without interaction.

Use cards only when items must be compared side by side. A card is a solid block with square corners, no shadow and no border on a contrasting surface. Never nest cards.

### Image container

Fixed aspect ratio, block shape by default, shoulder for one featured image. Hover scales the image to 1.03 inside a still frame, only when the image is a link. Captions use `small`, aligned to the image's left edge.

### Metrics

Show one to four figures in Display 800 with tabular figures. Each has a plain label and, where relevant, a period or source. Vary the size to show which matters most instead of making equal tiles. **Never publish an estimated, invented or placeholder figure.**

### Testimonials

One quote at a time, set large in Display 700, with full name, role and company. Use real, approved quotes only. No star ratings without a source, no automatic carousel. If there are no approved quotes, leave the section out.

### Forms

- Forms sit on white or bone. On any other surface, place them in a white panel.
- Labels stay visible above fields. Placeholders never replace labels.
- Fields are 56px tall, square, with a 1.5px `--c-control` border and 16px text so mobile browsers do not zoom.
- Ask only for what is needed to reply. Mark optional fields. Group long forms into steps with visible progress.
- Use correct input types and autocomplete values. Validate on leaving a field, then again on submission.
- Errors appear under the field with an icon and an instruction, linked by `aria-describedby`. On failed submission, focus moves to the first error and all entered data is kept.
- Success replaces the form with a clear confirmation and says what happens next. Failure offers a phone number or email.

### Footer

An ink surface with one closing invitation, contact details, navigation, legal links and business registration details. A very large wordmark may close the page, cropped at the bottom edge, provided a complete wordmark appears elsewhere. It must also be useful: phone and email are real links in readable text.

---

## 11. Content and conversion

**The site is mainly for carriers:** the trucking companies and drivers who would use HaulnHaul's dispatch services. Speak to them first. Any content for shippers is secondary and must not compete with the carrier message or action.

A carrier visiting for the first time should learn what HaulnHaul does, that it is for them and how to make contact from the hero alone. Assume many will arrive on a phone, between other tasks: keep calls one tap away and answers short.

**Priorities, in order:** what we do, why you can rely on us, how it works, what to do next.

- The primary action is "Talk to dispatch". It leads to a carrier details form (MC number, fleet size, fleet type, factoring and similar) in section 05. That section uses the id `carrier-form`.
- One primary conversion runs through the whole site. A phone route is always available as well.
- A contact action is reachable from every screen through the navigation, and appears in the page at least every three sections.
- Write in plain, active sentences. Say what happens: "We book the load, handle the paperwork and check in along the way."
- Use the trade terms carriers use, and explain one on first use where a new carrier might not know it.
- Avoid empty claims: "seamless solutions", "world-class", "unleash", "next-level", "your trusted partner".
- Never invent clients, numbers, certifications, coverage areas, awards or availability such as "24/7". Mark missing facts clearly in development and block release until they are supplied or removed.
- If a creative idea makes a service harder to understand, change the idea.

---

## 12. Responsive behavior

Design the mobile composition on purpose. It is not the desktop layout stacked in a column.

| | Mobile, under 768 | Tablet, 768 to 1199 | Desktop, 1200 and up | Large, 1920 and up |
|---|---|---|---|---|
| **Layout** | One dominant element per screen. Asymmetry through crops and offsets. | Two-part layouts at 5 and 3 columns | Full compositions | Content held at 1680px, color and images run full width |
| **Type** | Fluid minimum sizes, up to four headline lines | Fluid | Fluid | Maximum sizes |
| **Images** | 4:5 or 1:1 crops, edge to edge where strong | 3:2 and 4:5 | All ratios | Serve larger sources |
| **Navigation** | Full-screen panel | Full-screen panel | Inline links | Inline links |
| **Motion** | Levels 0 and 1 by default. No pinning except the preloader. | Short pins if tested | All levels | All levels |
| **Hover effects** | None. Content is visible. | Only for fine pointers | Yes | Yes |

- Test at 320, 390, 768, 1024, 1440 and 1920px, plus a phone in landscape.
- Nothing may cause horizontal scrolling. Clip deliberate overflow at the section with `overflow-x: clip`.
- Touch targets are at least 48 × 48px with 8px between them.
- Decide behavior by capability, not device name: `(hover: hover) and (pointer: fine)` for hover, width for layout.
- Use `svh` for content that must fit the screen and `lvh` for surfaces that must cover it.
- The order of content in HTML matches the visual reading order at every size.
- On mobile, replace a pinned sequence with a still composition or a single entrance that tells the same story.

---

## 13. Accessibility

The target is WCAG 2.2 level AA.

- **Contrast:** follow the matrix in section 3. Check text over photographs at its lightest or darkest point.
- **Keyboard:** everything works by keyboard in a logical order. No traps, including in the preloader and pinned sections.
- **Focus:** always visible with a 3px ring. Sticky navigation must not cover the focused element.
- **Structure:** one `h1` per page, ordered headings, landmarks, real lists, real buttons and links. A "Skip to content" link on every page.
- **Names:** icon-only controls have labels. Link text makes sense alone.
- **Split text:** animated headlines are announced once as a whole phrase, not letter by letter.
- **Color:** never the only signal for an error, a state or a category.
- **Zoom:** usable at 200% text size and at 400% zoom without two-way scrolling.
- **Reduced motion:** remove parallax, pinning, scaling and sliding. Content appears immediately, or with a fade of at most 200ms. All information remains.
- **Failure:** content is visible by default. Animation code hides it only once that code is running.

---

## 14. Technical and performance rules

The site uses:

| Need | Choice |
|---|---|
| Framework | Next.js App Router, React, TypeScript |
| Styling | CSS Modules with the custom properties in section 18. No additional styling dependency. |
| Motion | `gsap`, `@gsap/react`, and the ScrollTrigger, SplitText and CustomEase plugins included with GSAP |
| Fonts | `next/font`, self-hosted |
| Images | `next/image` |

Do not add another framework, styling system or animation library without a genuine technical reason and the owner's approval.

### Implementation

- Server components by default. Put animation in small client components around the elements that need it.
- Do not use `once: true` on ScrollTriggers. They play once by default, and GSAP fails if one removes itself while others are being set up.
- Use `useGSAP` with a scope so that timelines and ScrollTriggers are cleaned up. Use `gsap.matchMedia()` for breakpoints and reduced motion.
- Register plugins and eases in one shared module. Import motion tokens from one place.
- Do not set React state on every frame or scroll event. Use refs, timelines and `quickTo`.
- Create ScrollTriggers in page order. Refresh once after fonts load and after content changes height.
- Split text only after fonts load, and allow it to re-split when the width changes.
- To prevent hydration mismatches, never read the viewport, time, storage or random values during render.
- Load plugins and heavy sections only where used. Lazy-load media below the first screen.

### Budgets

Measured on a mid-range phone with a 4G connection, at the 75th percentile once there is real traffic.

| Measure | Limit |
|---|---|
| Largest Contentful Paint | 2.5s |
| Interaction to Next Paint | 200ms |
| Cumulative Layout Shift | 0.1, with a target of 0 from the preloader |
| First-load JavaScript, compressed | 200KB |
| Font files | 2 preloaded, 120KB total |
| Scroll-linked animation | 60 frames per second on desktop, no visible stutter on mobile |

If an effect breaks a budget, simplify the effect.

---

## 15. Consistency rules

These are mandatory for every implementation.

1. Every section uses the global palette and declares a surface.
2. Typography uses the two families and the type tokens.
3. Spacing uses the spacing tokens.
4. Reusable components keep their visual identity.
5. Easing and timing come from the motion tokens.
6. New sections complement the sections around them.
7. Consecutive sections do not repeat a composition.
8. No design trends are added for their own sake.
9. **Approved sections are not redesigned without the owner's permission.** This includes side effects from changing shared styles.
10. Usability is never traded for a visual effect.

A new token or variant is added only when two real uses need it. Add it to this document in the same change.

---

## 16. Section workflow

The site is developed section by section. The owner supplies the concept for each one. **Do not build sections that have not been requested, and do not change approved sections unless told to.**

### Before building

1. Read this document.
2. Review the sections already implemented, especially the ones directly above and below.
3. Identify the tokens and components that can be reused.
4. Write a short section brief:

```md
Section:
Role: what the visitor should understand or do here
Owner's concept:
Surface: white | bone | ink | orange | sky
Neighbors: surface and composition above and below
Composition:
Dominant element:
Motion level: 0 | 1 | 2 | 3, and what the motion explains
Mobile composition:
Reduced-motion version:
Primary action:
Missing facts or assets:
```

If the owner's concept conflicts with this document, point out the conflict, recommend a solution and let the owner decide. Record any approved exception below.

### Before calling it done

- [ ] Recognizably HaulnHaul with the logo hidden
- [ ] One clear first read, and the message is understood in five seconds
- [ ] Tokens only: no stray colors, sizes, spacing or easing
- [ ] Checked at 320, 390, 768, 1024, 1440 and 1920px with no horizontal scroll
- [ ] Works by keyboard, with visible focus
- [ ] Works with reduced motion and with JavaScript unavailable
- [ ] Contrast checked, including over images
- [ ] All claims and figures are real
- [ ] No console errors, hydration warnings, layout shift or leftover ScrollTriggers
- [ ] Neighboring and approved sections are unchanged

### Section register

Update this table whenever a section is approved.

| Section | Surface | Composition | Motion level | Status | Approved exceptions |
|---|---|---|---|---|---|
| Preloader | Orange, sky, ink | Section 8 | 3 | Approved 24 December 2026 | One 1.5% overshoot as the "n" recovers from the squeeze, for the soft physical response in the owner's concept |
| Hero | Ink | Two trucks pulling 53 ft dry van trailers, one rig white and one orange, each trailer carrying a line of the headline in ink, in front of a sky arch | 3, as the end of the preloader scene | Approved 24 December 2026 | Owner's choices: the headline is painted on dry van trailers with trucks in front, which drive in from each side and leave the same way; the primary button sits top right; the paragraph is Funnel Display 500 instead of Geist. The rigs are drawn to one scale, one unit to an inch, in `components/vehicles`, and their wheels turn by the distance travelled. The orange rig uses orange mixed with 18% ink for its seams and rails. |
| 02 The partnership | Sky | Stepped ledger. Three-line headline, then three full-width lines with a chapter under each | 3 for the arch, 1 for the chapters | Approved 24 December 2026 | Follows the hero's level 3 directly, because the arch joins the two scenes at the owner's request. Orange on sky for the full stop, the numbers and the truck cabs; the text itself is always ink. Each chapter line is a road, and a truck drives in along it with its wheels turning: a reefer for 01, a flatbed for 02 and a box truck for 03 (owner's choice). They share the hero's drawing parts in `components/vehicles` and one scale, so the box truck is shorter. Descriptions are Funnel Display 500, as in the hero. |
| 03 The dispatch experience | Ink | Route map seen from above. Four-line headline, then three services at the left, right and middle of the page, joined by one orange road | 3 | Approved 24 December 2026 | Follows section 02's level 3 at the owner's request. The headline runs to four lines so that each half of the sentence owns a side of the screen. Section 02's sky closes, by clip-path, into the headline's full stop, and the road starts there at the same width. The road is laid by `components/route/createRoad.ts` through the full stop and the markers, wherever the layout puts them. A truck draws it with the scroll and lights each marker. The stage is held for one viewport height; nothing else is pinned. Service numbers are sky, so orange belongs to the road. Descriptions are Funnel Display 500, as in the hero. |
| 04 Every mile | Bone | Flush-left three-line headline on thin rules, then one photograph that runs off the right edge, framed by the road, with the supporting copy below | 1, with a scroll-linked horizon, road and photo drift | Approved 24 December 2026 | The black of section 03 ends in a curved horizon that flattens as the light surface rises. The road comes back from the edge where it left and bends around the photograph, concentric with its shoulder. "detail." is ink on an orange block, because orange text is not allowed on bone. The small labels say where each thing happens and make no claim. Descriptions are Funnel Display, as in the hero. Photograph source, license and edits are in `components/journey/CREDITS.md`. |
| 05 Carrier form | Orange over white | A one-line headline and the carrier's own truck on an orange field, standing on the ground line. Below the line, on white, the three steps at the left and their questions at the right | 2, with a scroll-linked opening | Approved 24 December 2026 | The road from section 04 returns and widens until it is the scene. The truck is put together from the answers: the equipment couples to the tractor, the company name is painted on the trailer, the MC and USDOT numbers go on the cab, and a second truck follows when there is more than one. It moves along the road with each step and drives off when the form is sent. It carries no HaulnHaul branding, because it is the carrier's truck. The form shows one step at a time in the same space, so the page keeps its height. |
| 06 Closing scene and footer | Orange over ink | A two-line headline almost as wide as the page, the invitation at the left, and the large "n" at the right standing on the black footer | 1, with a scroll-linked opening | Approved 24 December 2026 | Orange follows section 05's orange at the owner's request; that section's white floor separates them. The orange rises with the "n"'s shoulder at its upper right corner, which squares off as it fills the screen. The "n" comes up out of the footer, which is the same black, so the two are one shape. This is the page's one large "n" after the preloader. A HaulnHaul truck waits in its arch and moves up when the button is hovered or focused. Links use a sky line on hover. Contact details and social profiles appear only when they are real. |

---

## 17. Open decisions and missing facts

### Choices proposed here

These apply until the owner changes them.

| Choice | Current default |
|---|---|
| Fonts | Funnel Display and Geist |
| Brand "n" and wordmark | Drawn from Funnel Display ExtraBold, orange "n" |
| Relative size in the preloader | A massive "n" with smaller "Haul"s on the same baseline |
| Repeat visits | Full preloader once per browser session, then the black "n" |
| Technology | Next.js, React, TypeScript, CSS Modules, GSAP |

### Facts needed from the owner

Do not guess these.

- Where the carrier form should deliver its details, and the phone or email to show if sending fails
- The privacy policy that covers those details
- Which carriers to focus on, such as owner-operators or fleets, and which equipment types
- Exact services and areas covered
- Phone, email, hours and business address
- Registration details that apply, such as MC and USDOT numbers
- Real figures, testimonials and client permissions
- Existing logo files and photography

---

## 18. Token reference

Copy this block into the global stylesheet as it stands. Sections 3 to 7 explain each value.

```css
:root {
  /* Color */
  --c-orange: #FF6B2C;
  --c-sky: #65C7E8;
  --c-ink: #101010;
  --c-white: #FFFFFF;
  --c-bone: #F4F3EF;
  --c-ink-raised: #1C1C1C;
  --c-ink-muted: #55534E;
  --c-bone-muted: #B8B6B0;
  --c-control: #777570;
  --c-rule: #D9D7D0;
  --c-rule-dark: #3A3A38;
  --c-error: #B3261E;

  /* Type: the font loader sets --font-funnel and --font-geist */
  --f-display: var(--font-funnel, "Funnel Display"), Arial, sans-serif;
  --f-text: var(--font-geist, "Geist"), Arial, sans-serif;
  --t-mega: clamp(4.5rem, 1.167rem + 14.815vw, 14.5rem);
  --t-display-1: clamp(3.25rem, 1.5rem + 7.778vw, 8.5rem);
  --t-display-2: clamp(2.625rem, 1.5rem + 5vw, 6rem);
  --t-h1: clamp(2.125rem, 1.5rem + 2.778vw, 4rem);
  --t-h2: clamp(1.75rem, 1.417rem + 1.481vw, 2.75rem);
  --t-h3: clamp(1.375rem, 1.25rem + 0.556vw, 1.75rem);
  --t-lead: clamp(1.1875rem, 1.083rem + 0.463vw, 1.5rem);
  --t-body: clamp(1.0625rem, 1.042rem + 0.093vw, 1.125rem);
  --t-ui: 1rem;
  --t-small: 0.875rem;

  /* Space */
  --s-1: 0.25rem;
  --s-2: 0.5rem;
  --s-3: 0.75rem;
  --s-4: 1rem;
  --s-5: 1.5rem;
  --s-6: 2rem;
  --s-7: 3rem;
  --s-8: 4rem;
  --s-9: 6rem;
  --space-stack: clamp(2rem, 1.167rem + 3.704vw, 4.5rem);
  --space-section-tight: clamp(3.5rem, 2.333rem + 5.185vw, 7rem);
  --space-section: clamp(5.5rem, 3.333rem + 9.63vw, 12rem);

  /* Layout */
  --gutter: clamp(1.25rem, 0.167rem + 4.815vw, 4.5rem);
  --content-max: 105rem;
  --measure: 65ch;
  --grid-columns: 4;
  --grid-gap: 1rem;

  /* Shape */
  --seam: 3px;
  --shoulder-s: 18px;
  --shoulder-l: clamp(3rem, 1.5rem + 6vw, 8rem);

  /* Motion */
  --d-instant: 120ms;
  --d-fast: 220ms;
  --d-base: 450ms;
  --d-slow: 800ms;
  --d-cinematic: 1200ms;
  --e-arrive: cubic-bezier(0.16, 1, 0.3, 1);
  --e-travel: cubic-bezier(0.76, 0, 0.24, 1);
  --e-depart: cubic-bezier(0.7, 0, 0.84, 0);

  /* Layers */
  --z-content: 1;
  --z-nav: 100;
  --z-menu: 200;
  --z-preloader: 300;
  --z-skip-link: 400;
}

@media (min-width: 48rem) {
  :root { --grid-columns: 8; --grid-gap: 1.5rem; }
}

@media (min-width: 75rem) {
  :root { --grid-columns: 12; --grid-gap: 2rem; }
}

/* Surfaces */
:root,
[data-surface="white"] {
  --surface: var(--c-white);
  --text: var(--c-ink);
  --text-muted: var(--c-ink-muted);
  --rule: var(--c-rule);
  --action: var(--c-orange);
  --action-text: var(--c-ink);
  --focus: var(--c-ink);
}
[data-surface="bone"] {
  --surface: var(--c-bone);
  --text: var(--c-ink);
  --text-muted: var(--c-ink-muted);
  --rule: var(--c-rule);
  --action: var(--c-orange);
  --action-text: var(--c-ink);
  --focus: var(--c-ink);
}
[data-surface="ink"] {
  --surface: var(--c-ink);
  --text: var(--c-white);
  --text-muted: var(--c-bone-muted);
  --rule: var(--c-rule-dark);
  --action: var(--c-orange);
  --action-text: var(--c-ink);
  --focus: var(--c-white);
}
[data-surface="orange"] {
  --surface: var(--c-orange);
  --text: var(--c-ink);
  --text-muted: var(--c-ink);
  --rule: var(--c-ink);
  --action: var(--c-ink);
  --action-text: var(--c-white);
  --focus: var(--c-ink);
}
[data-surface="sky"] {
  --surface: var(--c-sky);
  --text: var(--c-ink);
  --text-muted: var(--c-ink);
  --rule: var(--c-ink);
  --action: var(--c-ink);
  --action-text: var(--c-white);
  --focus: var(--c-ink);
}

[data-surface] {
  background: var(--surface);
  color: var(--text);
}

.container {
  width: min(100% - 2 * var(--gutter), var(--content-max));
  margin-inline: auto;
}
.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  column-gap: var(--grid-gap);
}
```
