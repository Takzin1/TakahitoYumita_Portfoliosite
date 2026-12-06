# PROJECT CRIMSON — Motion System

Implementation: **CSS animations/transitions + IntersectionObserver only.**
No GSAP, no Motion/Framer, no WebGL/Three.js, no new animation libraries.
All animated properties are `transform`, `opacity`, or `clip-path`.

## Motion tokens

Defined once in `src/app/globals.css` (`:root`); components must not invent
their own durations.

| Token | Value | Use |
|---|---|---|
| `--motion-micro` | 120ms | Reserved micro-interactions |
| `--motion-fast` | 180ms | Hover colour transitions, nav links |
| `--motion-standard` | 320ms | Menu items, view transitions, chapter indicator |
| `--motion-slow` | 600ms | Scroll reveal, mobile menu mask, hero steps |
| `--motion-cinematic` | 900ms | Line drawing, image mask reveal |
| (timeline) | 1400ms | Timeline rule growth only (documented exception) |

Easing: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`,
`--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`.

## Components

| Piece | File | Behaviour |
|---|---|---|
| `Reveal` | `src/components/Reveal.tsx` | IO-based, fires once then unobserves. Variants: `up` (fade + 26px rise), `mask` (image clip-path reveal), `line` (scaleX draw), `grow` (scaleY, timeline). Stagger via `delay` prop → `--reveal-delay`. |
| Hero intro | `src/components/Hero.tsx` + CSS | Sequence: wordmark fade (0ms) → crimson rule draws (120ms) → two brand lines mask-rise (240/390ms) → JP line + name (620ms) → CTAs + scroll indicator (850ms + 320ms ≈ 1.17s total). Runs **once per session** (`sessionStorage` gate `autonomia-crimson-intro`); revisits and reduced-motion load settled. Never blocks interaction (pure CSS animation on already-rendered content). |
| Scroll progress | `src/components/ScrollProgress.tsx` | Fixed 2px crimson bar, scaleX by scroll position, rAF-throttled, transform-only. |
| Chapter indicator | `src/components/ChapterNav.tsx` | Home only, ≥xl screens. IO with centre root-margin marks the current chapter number in crimson. Anchor links only — no scrolljacking. |
| Timeline growth | `src/components/Timeline.tsx` | Crimson rule scaleY-grows when the timeline enters view; entries stagger-reveal; nodes are crimson dots. |
| Mobile menu | `src/components/Header.tsx` + CSS | Full-screen, clip-path mask opens top-down (600ms), items stagger in (45ms steps), Escape closes, focus moves to first item and returns to the toggle, body scroll locked while open. |
| Page transitions | CSS `@view-transition` | Native cross-document View Transitions: old page fades out, new page fades in with a crimson top-line sweep (clip-path). Progressive enhancement only — unsupported browsers navigate normally; back/forward, direct URLs and anchors are unaffected. |
| Hero parallax | `Hero.tsx` | Backdrop grid/glow translateY at 8% of scroll, rAF-throttled, disabled when the hero is offscreen (IO) or reduced motion is set. |

## Mosaic Resolution (refinement pass, 2026-12-06)

Concept: **"from field noise to clarity"** — the mosaic resolving is the
research process made visible: a blurred field brought into focus.

| Piece | File | Behaviour |
|---|---|---|
| Hero mosaic | `src/components/MosaicField.tsx` | Two-layer SVG tile field driven by one CSS variable `--resolve` (0→1). **Intro:** rAF ease-out animates 0 → 0.55 over 1100ms (in step with the hero text intro, first home load of a session only). **Scroll:** rAF-throttled scroll handler continues 0.55 → 1 across the first ~100vh, then stops — no perpetual animation. As `--resolve` rises: the coarse layer fades + de-blurs out, the fine 16×10 grid sharpens (`blur` 5px→0, contrast 0.82→1, scale 1.045→1), hairline gridlines fade in, and the crimson knowledge line draws (`stroke-dashoffset` 1→0) with its nodes fading in. |
| Photo mosaic | `src/components/PhotoMosaic.tsx` | 8×6 dark tiles overlay the SFC photo; IntersectionObserver (threshold 0.3) triggers a diagonal clearing sweep — per-tile `transition-delay = (col + row) × 40ms`, `--motion-slow` (600ms), tiles fade + scale to 0.55 — then the overlay is removed from the DOM (~1.28s after trigger). The photo itself is never filtered or altered. |

Safety, specific to the mosaic:

- `--resolve` defaults to **1 in CSS**: no-JS, JS failure, session revisit and
  reduced-motion all render the final clear state immediately. JS only ever
  *lowers* the variable at the start of a first-visit intro.
- Reduced motion: the mosaic driver returns immediately (variable untouched),
  CSS forces the settled state, and the photo overlay is `display: none`.
- Photo tiles are visible only under `html.js`; without JS no overlay covers
  the photo. If IntersectionObserver is unavailable the overlay is dropped.
- Performance: the scroll handler is passive + rAF-throttled and checks an
  IntersectionObserver visibility flag; the intro rAF loop ends after 1100ms;
  animated properties are `filter` / `opacity` / `transform` /
  `stroke-dashoffset` only. Tile geometry is generated once from a seeded
  PRNG (no runtime cost, identical SSR/CSR markup).

## Opening Curtain （幕開け）

A game-title-card / theatre-curtain opening for the home page only,
implemented in `src/components/OpeningCurtain.tsx`. It gives the site a
"the game begins" moment without arcade cheese: no sound, no blinking
"PRESS START" — the only interactive element is a quiet SKIP label.

### Sequence (total overlay ≈ 1.55s, hero readable well within ~2.2s)

| Time | Stage |
|---|---|
| 0ms | Blackout. Two `#0a0a0a` panels with a faint vertical fold texture meet at a crimson seam; the seam draws top-to-bottom (`scaleY`, cinematic). |
| 60–620ms | Title card on the blackout: "PROJECT AUTONOMIA" (mono, crimson accent) → "TAKAHITO YUMITA" (serif) → crimson line draws (96px) → brand line "Research in the field. Build for humanity." + name. |
| 650ms | **Parting:** title card fades (fast token), seam dissolves, panels slide outward — `transform: translateX(±101%)` over `--motion-cinematic` (900ms) with `--ease-in-out`. |
| 950ms | **Handoff:** `finishOpening()` fires (see below) — the hero text intro and the mosaic resolution (0 → 0.45) start while the panels still cover the frame edges. |
| 1550ms | Panels fully out; overlay unmounts; scroll lock released. |

### Coordination — one shared gate (`src/lib/intro.ts`)

The session decision is computed once per page load and memoised in
`src/lib/intro.ts` (`openingWillPlay()`), so the curtain, the hero intro
and the mosaic can never disagree:

- `Hero.tsx` holds the intro's initial states under a `.hero-pre` class
  while the curtain is up, then swaps to `.hero-anim` at the handoff.
- `MosaicField.tsx` holds `--resolve: 0` behind the curtain and starts
  its rAF intro at the same signal.
- The signal is `data-opening="done"` on `<html>` plus the
  `autonomia:opening-done` event; `onOpeningDone()` also has a 3s safety
  timeout, so a missing curtain can never stall the hero.

### Gates (all mandatory, all verified)

- **Session:** plays only on the first home load per session
  (`sessionStorage` key `autonomia-crimson-intro`, marked when the
  opening finishes or is skipped). Revisits and back-navigation to home
  show the settled hero immediately.
- **Skip:** any `pointerdown` / `keydown` / `wheel` / `touchstart`
  during the opening finishes it instantly. A focusable
  "SKIP ▸" button (mono, crimson on hover, localised `aria-label`)
  sits bottom-right.
- **Scroll lock:** `overflow: hidden` on `<html>`/`<body>` only while
  the overlay is up; always restored on finish, skip and unmount.
- **Reduced motion:** the gate returns false — no overlay at all; CSS
  also force-hides `.opening-curtain` under the reduced-motion block.
- **No-JS / SEO:** the component renders nothing on the server and
  nothing before its mount effect decides, so hero HTML is served
  exactly as before and is never hidden without JS. The overlay is
  `position: fixed` — zero CLS.
- **Scope:** home page (`/[locale]`) only, ja and en alike; never on
  subpages. Sound: none, ever.

### Screenshot hooks

Query params affect only the client-side overlay (production behaviour
without them is unchanged): `?opening=preview` replays the sequence
ignoring the session gate; `?opening=title` freezes the title card;
`?opening=parting` freezes the panels mid-part (translateX ±58%, seam
at 45% opacity). Frozen stages have no timers and no scroll lock, and
still dismiss on pointer/key input.

## Safety rules (binding)

1. **No-JS safety:** reveal pre-hiding applies only under `html.js` (class added
   by an inline script in the locale layout). If JS is disabled or fails, all
   content is fully visible.
2. **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables all
   animations/transitions and forces every reveal variant visible; the hero
   renders settled; smooth scrolling is turned off.
3. **Performance:** animations use transform/opacity/clip-path only; observers
   unobserve after firing; scroll handlers are passive + rAF-throttled;
   offscreen parallax stops.
4. **Meaning:** every animation maps to a content idea — chapters *arrive* in
   reading order, the timeline *grows* with time, project rows *progress* by
   index, the brand line *draws* before the message appears.
