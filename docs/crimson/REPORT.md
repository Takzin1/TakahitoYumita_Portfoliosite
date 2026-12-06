# PROJECT CRIMSON — Implementation Report

Date: 2026-12-06 · Branch: `feature/project-crimson` (from `main`) · Status: **not pushed, not merged** — awaiting owner review.

## What changed (summary)

The light editorial theme (`#FAFAF7` / `#8B2332`) was replaced site-wide by the
CRIMSON dark system (`#080808` base, crimson `#C8102E` under a strict usage
budget). No old-theme colour remains anywhere in `src/` (verified by grep).
Content, routes, URLs, basePath handling, static export, i18n dictionary and
all factual data are unchanged.

- **Home** rebuilt as scroll storytelling: cinematic hero + CHAPTER 01 IDENTITY
  → 02 PHILOSOPHY → 03 PROJECTS → 04 RESEARCH → 05 ACHIEVEMENTS → 06 JOURNAL →
  07 CONNECT, each an entry point to the existing subpages, with a crimson
  scroll-progress bar and an xl-only chapter indicator (01–07). No scrolljacking.
- **Hero:** wordmark fade → crimson rule draw → two brand lines mask-rise
  ("humanity" in crimson) → JP line + name → CTAs + scroll indicator.
  Total ≈1.17s, CSS-only, plays once per session (`sessionStorage` gate),
  settled for reduced-motion. Background: fine CSS grid + one restrained
  crimson radial hairline + cheap backdrop parallax. No video/WebGL.
- **Navigation:** fixed dark header, crimson active state; mobile full-screen
  menu (clip-path mask, staggered items, JA/EN switch, Escape, focus
  management, scroll lock).
- **Projects:** editorial showcase rows (large mono index, question/summary,
  development + validation status) on the index; detail pages restyled with
  status distinctions, related-research and links sections (no verified URLs
  exist, so none are shown).
- **Research:** academic structure — Interests / Questions (Q01–Q04) /
  Methodology + Research Cycle / Working Papers / Publications / Conference
  Presentations / Research Notes / Collaborations / Academic Independence.
  Empty categories carry honest "in preparation" states.
- **Achievements:** chronological timeline, crimson growing rule + nodes,
  category badges kept distinct, project tag + URL rendered only when data
  has them (currently no URLs).
- **All other pages** (about, education, philosophy, journal, media,
  publications, contact) restyled to the dark tokens; contact CTA is crimson;
  the contact address remains the existing placeholder and is not presented
  as a real address anywhere new.
- **SEO:** metadata/canonical/hreflang/sitemap/robots/JSON-LD kept;
  `theme-color` = `#080808`; WebSite JSON-LD added in the layout;
  BreadcrumbList added on Projects index and project detail pages; OG image
  regenerated dark/crimson; icon.svg aligned (`#080808` + crimson rule).
  No ScholarlyArticle (no publications exist).

## Changed files

Modified (20): `src/app/globals.css`, `src/app/page.tsx`, `src/app/icon.svg`,
`src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`,
`src/app/[locale]/opengraph-image.tsx`, `src/app/[locale]/about/page.tsx`,
`src/app/[locale]/achievements/page.tsx`, `src/app/[locale]/contact/page.tsx`,
`src/app/[locale]/journal/page.tsx`, `src/app/[locale]/media/page.tsx`,
`src/app/[locale]/projects/page.tsx`, `src/app/[locale]/projects/[slug]/page.tsx`,
`src/app/[locale]/publications/page.tsx`, `src/app/[locale]/research/page.tsx`,
`src/components/Header.tsx`, `src/components/Footer.tsx`,
`src/components/Section.tsx`, `src/components/VisitPhoto.tsx`, `src/lib/seo.ts`.

New (10): `src/components/Reveal.tsx`, `src/components/Hero.tsx`,
`src/components/ChapterNav.tsx`, `src/components/ScrollProgress.tsx`,
`src/components/Timeline.tsx`, `docs/crimson/BENCHMARK.md`,
`docs/crimson/DESIGN_SYSTEM.md`, `docs/crimson/MOTION_SYSTEM.md`,
`docs/crimson/REPORT.md`, `docs/crimson/screenshots/*.png` (7 files).

## Build & test results (all executed 2026-12-06)

| Check | Result |
|---|---|
| `npm run build` (plain) | ✅ 39 static pages generated |
| `npm run build` with `NEXT_PUBLIC_BASE_PATH=/TakahitoYumita_Portfoliosite` + GitHub Pages `NEXT_PUBLIC_SITE_URL` | ✅ 39 pages; spot checks passed (all 7 chapter ids, hero mask lines, timeline markup, `#080808` + theme-color, basePath-prefixed photo path, photo present in `out/images/`) |
| `npx tsc --noEmit` | ✅ no errors |
| `npm run lint` | ✅ clean (0 errors, 0 warnings) |
| `npm test` (smoke) | ✅ "smoke ok: routes=11 projects=4 data files parse" |

Bugs found by screenshot/Playwright verification and fixed during this phase:
1. Image mask reveal deadlocked IntersectionObserver (clip-path on the observed
   element keeps its intersection ratio at 0) → clip moved to an inner wrapper.
2. `backdrop-blur` on the header created a containing block that trapped the
   fixed full-screen mobile menu inside the header box (76px tall) → blur
   removed, solid background.
3. Horizontal overflow at 320–390px from long Japanese achievement titles in
   flex rows → `min-w-0` + `overflow-wrap:anywhere` on those titles.

## Accessibility notes

- Contrast ratios were **computed** (relative-luminance formula) for all main
  pairs — full table in DESIGN_SYSTEM.md. Body text 18.37:1, secondary 9.66:1,
  red text always `#FF354D` (5.60:1, AA); `#C8102E` (3.40:1) is restricted to
  large text/UI/fills; `#780B20` never carries text.
- `prefers-reduced-motion`: verified with Playwright emulation — all reveal
  content fully visible, hero settled, no animation.
- No-JS safety: reveal pre-hiding only applies under `html.js` (inline script);
  with JS disabled everything is visible (verified by design + class gating).
- Skip link, `:focus-visible` outline in highlight red, semantic landmarks,
  aria labels on nav/menu/locale switch, `aria-expanded`/`aria-current`,
  menu focus move/return, Escape to close.
- Playwright checks: no horizontal overflow at 320/375/390/430/768/1024/1440/
  1920px across home, project detail, achievements, research, contact
  (after fix #3); reveal + mask + timeline verified firing on scroll;
  mobile menu verified full-screen (844px) with items visible.

## Performance notes

- Zero new runtime dependencies; animation is CSS + IntersectionObserver only.
- Animated properties: transform/opacity/clip-path only; observers unobserve
  after firing; scroll handlers passive + rAF-throttled; parallax stops
  offscreen. Fonts: one family added (IBM Plex Mono, 2 weights, latin subset).
- **Lighthouse was NOT run** — no performance scores are claimed. LCP/INP/CLS
  are unmeasured; the design keeps the hero text-first (no hero image), which
  is favourable, but that is not a measurement.

## Screenshots (Playwright, Chromium headless, from the basePath build)

`docs/crimson/screenshots/`: `home-ja-1440-hero.png`, `home-ja-1440-full.png`,
`home-ja-1440-chapter01.png` (identity + photo + caption), `home-ja-1440-chapter03.png`
(projects), `home-ja-390-hero.png`, `home-ja-390-full.png`,
`home-ja-390-menu.png` (full-screen menu), `achievements-ja-1440.png` (timeline).
Note: full-page captures scroll-triggered reveals conservatively; the
viewport/scrolled captures show the settled revealed state.

## Before / after

Before: light paper background, bordeaux accent, static stacked sections,
scrollable inline nav, plain list achievements, placeholder hero portrait box.
After: near-black cinematic brand surface, crimson as a scarce signal colour,
chapter storytelling home, animated (but reduced-motion-safe) reveals,
timeline achievements, full-screen mobile menu, mono structural typography.
The hero portrait placeholder box was removed — the only photograph used is
the real SFC visit photo, with its aspiration caption unchanged.

## Unresolved / not verified

- **Lighthouse scores: unmeasured** (no claim made).
- **Browsers/devices NOT tested:** Safari, iOS Safari, Firefox, Edge,
  Android Chrome, and all real devices. Only Chromium headless (Playwright)
  at the widths listed above was verified.
- View Transitions (`@view-transition`) are progressive enhancement; behaviour
  verified only by spec compliance, not per-browser.
- Contact form remains UI-only with the placeholder `mailto:` address
  (pre-existing; unchanged, and never presented as a real contact).
- Achievement official URLs remain absent (none verified) — by design.
- GitHub Pages deployment of this branch was **not** performed; the workflow
  on `main` is untouched. Deploy = merge to `main` after owner approval
  (see docs/DEPLOYMENT.md).

## Refinement pass — Mosaic Resolution (2026-12-06, same branch)

Owner feedback: "モザイクがより鮮明になっていく page にしたい。グラフィックを
より洗練させてほしい" — implemented as the **Mosaic Resolution** system
(concept: *from field noise to clarity*; full description in DESIGN_SYSTEM.md
and MOTION_SYSTEM.md).

What was built:

- **Hero mosaic** (`src/components/MosaicField.tsx`, new): two-layer seeded
  SVG tile field driven by one CSS variable `--resolve`. Intro animates
  0 → 0.55 in 1100ms (first visit per session), scroll through the first
  ~100vh completes 0.55 → 1, then everything stops. Coarse layer dissolves,
  fine 16×10 grid sharpens (blur/contrast/scale), hairline grid fades in,
  crimson knowledge line (node-and-line path) draws itself. Session gate,
  reduced-motion and no-JS all render the final clear state.
- **Photo mosaic reveal** (`src/components/PhotoMosaic.tsx`, new): the SFC
  photo is covered by an 8×6 dark tile grid that clears in a diagonal sweep
  on scroll-in and is removed from the DOM; the photo itself is untouched.
  Wired into `VisitPhoto` (replacing the previous clip-mask reveal).
- **Research cycle diagram** (`src/components/ResearchCycle.tsx`, new):
  serpentine node-and-line SVG loop with mono numerals and one crimson
  return arc; used on the Research page and Home Chapter 04 (small screens
  fall back to a mono-numbered list).
- **Project motifs** (`src/components/ProjectMotif.tsx`, new): abstract
  hairline SVG mark per project (signal arcs / hex mesh / nested frames /
  steam waves over a bowl arc), greys + one crimson accent; shown on Home
  Chapter 03, the Projects index and project detail headers.
- **Divider system** (`Section.tsx`): every section/chapter boundary is now
  crimson segment + full-width hairline + mono index (`CH.01`, …); chapter
  headings gained a crimson tick and stricter grid. Home chapter sections no
  longer use plain `border-t`.
- **Timeline**: nodes are now crimson rings (border + inset dot); year
  headers carry a crimson segment and a mono entry count; grow animation
  unchanged.
- **Wordmark lockup**: header brand is now a two-line lockup (serif name /
  mono "PROJECT AUTONOMIA" with crimson rule); footer opens with the mono
  wordmark + crimson rule.

Tuning note: the first screenshot round showed the mosaic reading as a
heavy red checkerboard (coarse tiles too large, crimson too frequent and
too opaque). It was rebalanced before final capture: coarse grid 5×3 →
8×5, coarse crimson restricted to deep `#780B20` at ≤0.45 opacity with a
stronger blur, fine-layer tile contrast lowered (gray ≤0.68, crimson
≤0.62, ≈5% frequency, 25% of those bright), mobile mosaic opacity 0.6.

Verification (this pass, all executed):

| Check | Result |
|---|---|
| `npm run build` (plain) | ✅ |
| `npm run build` (GitHub Pages basePath env) | ✅ |
| `npx tsc --noEmit` / `npm run lint` / `npm test` | ✅ all pass (one lint error in PhotoMosaic found and fixed during the pass) |
| Playwright screenshots | ✅ `mosaic-hero-1440.png`, `mosaic-hero-390.png` (intro-settled), `mosaic-hero-resolved.png` (scrolled, sharpened grid), `mosaic-photo-reveal.png` (photo fully clean, overlay count 0 after sweep), `mosaic-research.png` (cycle diagram), `mosaic-projects-chapter.png` (motifs), `mosaic-timeline.png` (ring nodes) — all visually inspected |
| Horizontal overflow | ✅ 0px at 1440 / 390 and on the research page (Playwright-measured) |

Still **not measured**: Lighthouse. Browsers other than Chromium headless
remain untested (unchanged from the list below).

### Tuning pass — mosaic STRONGER (user decision, 2026-12-06)

The user reviewed the mosaic pass and directed: bigger tiles, the
resolution change unmistakable — the mosaic is now the hero's protagonist.
Strength was achieved through tile size and blur contrast, not red
saturation (the earlier checkerboard warning still applies).

- **Coarse layer**: 8×5 (80px) → **5×3 blocks of 134px**; opacity range
  narrowed and raised (gray 0.40–0.64, deep crimson only 0.36–0.52), blur
  strengthened to 16px at `--resolve: 0`. State 0 reads at a glance as an
  unresolved mosaic.
- **Fine layer**: arrival is a bigger jump — opacity floor 0.30 → 0.12,
  blur 5px → 8px at resolve 0, contrast now sweeps 0.70 → 1.05; crimson
  slightly more frequent in the fine layer only (5% → 8%, 35% of those
  bright, max opacity 0.72). Gridlines arrive late (opacity ∝ resolve²,
  max 0.85); knowledge line is bolder (stroke 2px, larger nodes, opacity
  0.05 → 1).
- **Progression**: intro target 0.55 → **0.45** (wider range); the
  scroll-linked segment uses a lag curve (p^1.3) over the first viewport,
  so the sharpening stays perceptible while scrolling instead of snapping
  clear. Intro still ≤1.2s; all animation remains
  transform/opacity/filter/stroke-dashoffset, rAF-throttled, and stops
  after the first ~100vh.
- **Photo reveal**: tiles 8×6 → **6×4** — the diagonal sweep clears in
  larger blocks and reads more boldly; final state is still the untouched
  photo, overlay removed from the DOM.
- **Legibility**: a flat dark scrim (30% `#080808`, masked to fade out by
  78% width) now sits over the mosaic under the text column; hero copy was
  visually verified fully readable at resolve 0, 0.45 and 1.
- Session revisit / reduced-motion / no-JS still land on the final clear
  state (CSS default `--resolve: 1` unchanged).

Verification (this pass, all executed): plain build ✅, GitHub Pages
basePath build ✅, `tsc --noEmit` ✅, lint ✅, `npm test` ✅. Playwright:
`mosaic-hero-strong-unresolved.png` (resolve ≈ 0), `mosaic-hero-strong-mid.png`
(intro-settled 0.45), `mosaic-hero-strong-resolved.png` (resolve 1),
`mosaic-photo-strong.png` (mid-reveal, 6×4 sweep) — all visually inspected;
the unresolved → resolved difference is obvious at a glance and the text
is legible in every state. Horizontal overflow 0px at 320 / 390 / 768 /
1024 / 1440 / 1920 (Playwright-measured).

## Opening pass — Game-opening curtain sequence (2026-12-06, same branch)

User request: 「ゲームが幕開けする的なエフェクト」 — an opening like a
game title screen / a theatre curtain rising, kept premium and quiet.

- **New component** `src/components/OpeningCurtain.tsx` (home only):
  blackout title card ("PROJECT AUTONOMIA" mono → "TAKAHITO YUMITA"
  serif → crimson line → brand line) for 650ms, then two curtain panels
  part over the cinematic token (900ms) along a crimson seam that draws
  in during the card and dissolves as they part. No sound, no blinking
  "PRESS START"; the game feel comes from the title card + a quiet
  "SKIP ▸" affordance (focusable, localised aria-label).
- **Shared gate refactored** into `src/lib/intro.ts`: one memoised
  per-load decision (`openingWillPlay()`) now drives the curtain, the
  hero text intro and the mosaic intro, replacing the duplicated
  sessionStorage reads in `Hero.tsx` / `MosaicField.tsx`. The hero
  holds its initial states under a new `.hero-pre` class while the
  curtain is up; at +950ms the curtain fires `finishOpening()`
  (`data-opening="done"` + event, 3s safety timeout in
  `onOpeningDone()`), the hero swaps to `.hero-anim`, and the mosaic
  starts resolving from the unresolved state it held behind the
  curtain. Overlay total ≈ 1.55s.
- **Gates verified with Playwright** (fresh contexts, production
  build): overlay appears on first load and is gone at ≈1.55s after
  mount; click-skip settles in **17ms** with the hero intro triggered
  and scroll restored; same-session revisit shows **no** overlay;
  `prefers-reduced-motion` shows **no** overlay and hero opacity 1;
  `/en/` plays it, `/ja/about/` does not; scroll is locked only during
  the sequence and always released; SSR HTML contains the hero content
  and zero curtain markup (no-JS/SEO unchanged). Any pointer, key,
  wheel or touch input skips instantly.
- **Screenshots**: `opening-stage-title.png` (title card, 1440),
  `opening-stage-parting.png` (panels frozen mid-part via
  `?opening=parting`, crimson seam visible, unresolved mosaic in the
  gap), `opening-stage-revealed.png` (settled hero right after the
  opening, mosaic at resolve 0.45), `opening-390.png` (title card at
  390px, horizontal overflow 0px). Deterministic stage capture uses
  the documented `?opening=title|parting|preview` hooks
  (see MOTION_SYSTEM.md, "Opening Curtain").
- Verification (this pass): plain build ✅, GitHub Pages basePath
  build ✅, `tsc --noEmit` ✅, lint ✅ (one `set-state-in-effect`
  error in the new component found and fixed by deferring the initial
  phase set to rAF), `npm test` ✅.

## Content update guide (unchanged workflow)

Edit the structured data files in `src/data/` (projects, achievements,
publications, journal, media, profile, education) and the dictionary in
`src/lib/i18n.ts`; pages re-render from data. New achievements automatically
join the timeline (year grouping + category badge). New publications added to
`src/data/publications.ts` will replace the honest empty states on both the
Publications page and the Research page.
