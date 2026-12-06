# PROJECT CRIMSON — Benchmark Study (Phase 2)

Light web study conducted 2026-12-06. **Design principles only** were extracted.
No logos, images, text, or code from any reference site were copied.

## Sources

| Site | URL |
|---|---|
| Ferrari | https://www.ferrari.com/ |
| Porsche | https://www.porsche.com/ |
| Porsche Design System | https://designsystem.porsche.com/ |
| Apple | https://www.apple.com/ |
| Sony Design | https://www.sony.com/en/SonyInfo/design/ |
| MIT Media Lab | https://www.media.mit.edu/ |
| IBM Design Language | https://www.ibm.com/design/language/ |
| Google DeepMind | https://deepmind.google/ |
| NASA | https://www.nasa.gov/ |

## Principles extracted per site

### Ferrari — cinematic restraint
- Near-black canvas with white display type; a single racing red used *scarcely* —
  CTAs and a few brand moments only, never as atmosphere.
- Full-bleed cinematic first view; headlines sit quietly, photography carries emotion.
- Display type at modest weights (no bombastic bold); uppercase labels with wide tracking.
- Sharp corners (0–2px radius) read as precision; hairline rules instead of shadows.
- Explicit spacing ladder; generous editorial pacing.
→ **Adopted:** near-black base, one red with a strict budget, sharp corners, hairlines over shadows, uppercase mono labels.

### Porsche / Porsche Design System — token discipline
- Monochromatic foundation; colour is *functional* (state/action), not decorative.
- A published token system (fluid type scale, static + fluid spacing tokens) is the
  single source of truth; components are customised via tokens, not overrides.
- Accessibility is a system feature: WCAG-compliant components, 200% text zoom,
  relative units, light/dark via `color-scheme`.
- Large type at regular weight; calm configurator-like surfaces; measured vertical rhythm.
→ **Adopted:** CSS custom-property tokens for colour *and* motion durations; documented
contrast pairs; fluid-but-bounded type sizes; no per-component ad-hoc animation speeds.

### Apple — hierarchy through scale and whitespace
- One product, one huge statement per viewport band; almost no competing chrome.
- Enormous whitespace; the eye is given exactly one thing at a time.
- Sans type at very large sizes with tight leading for headlines, small quiet body text.
→ **Adopted:** hero with a single message (two lines), chapter-based home page with
one idea per chapter, large serif headlines against long quiet gaps.

### Sony Design — quiet technology
- Design presented as philosophy first ("design is a creative act"), technology understated.
- Restrained grids, muted imagery, generous negative space; brand expressed by
  consistency rather than decoration.
→ **Adopted:** philosophy chapter placed second on the home page (before projects);
restrained grid backdrop in the hero instead of visual effects.

### MIT Media Lab — research as a living stream
- The home page is a stream of *current research stories* — question-led headlines
  ("What if…?", "Can…?") rather than institutional categories.
- Projects and news share one visual language; the archive grows over time.
→ **Adopted:** Research Questions section (Q01–Q04) on the Research page; Journal
chapter treated as a first-class part of the home story, not a footnote.

### IBM Design Language — a named, teachable system
- A public design language with its own typeface family (IBM Plex), philosophy pages,
  and galleries — the system itself is documented and versioned.
- Grid discipline (2x grid) and a strong editorial voice.
→ **Adopted:** IBM Plex Mono for structural labels/numbers; the CRIMSON system is
documented in this folder (DESIGN_SYSTEM.md / MOTION_SYSTEM.md) as a public artefact.

### Google DeepMind — research publishing structure
- Models/research presented as large titled entries with one-line descriptors;
  long-form "stories" carry the depth; navigation stays minimal.
→ **Adopted:** project showcase rows (large index + name + one-line summary +
status), research page organised as academic sections with honest empty states.

### NASA — mission-archive information design
- Dense, trustworthy information design: mission archives, timelines and records
  organised chronologically with factual metadata (dates, categories, status).
→ **Adopted:** achievements rebuilt as a chronological timeline with year,
category and project metadata kept strictly separate and factual.

## Synthesis — what CRIMSON takes, and what it refuses

Takes: near-black canvas; one red under a strict usage budget; tokenised colour,
spacing and motion; question-led research presentation; chronological factual
timelines; documented system; accessibility as a feature.

Refuses: full-bleed stock photography we do not own, copied layouts, brand marks,
proprietary typefaces, heavyweight animation libraries, and any visual device
that would imply achievements, facilities or affiliations that do not exist.
