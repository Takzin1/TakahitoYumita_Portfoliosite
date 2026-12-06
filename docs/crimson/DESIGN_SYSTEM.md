# PROJECT CRIMSON — Design System

PROJECT AUTONOMIA brand redesign (2026-12-06). This system **replaces** the
previous light theme (`#FAFAF7` background / `#8B2332` bordeaux accent) entirely.
No old-theme colours remain in `src/`.

## Colour tokens

Defined in `src/app/globals.css` (`@theme`) and used as literal hex values in
components for consistency with the existing codebase style.

| Token | Value | Role |
|---|---|---|
| `--color-void` | `#080808` | Background primary |
| `--color-coal` | `#101010` | Background secondary / alternating chapters, footer |
| `--color-surface` | `#141414` | Surface (note boxes, badges, inputs) |
| `--color-elevated` | `#1C1C1C` | Surface elevated (reserved) |
| `--color-line` | `#292929` | Borders / hairlines |
| `--color-crimson` | `#C8102E` | Crimson primary — fills, rules, nodes, CTA background |
| `--color-highlight` | `#FF354D` | Crimson highlight — red *text* and small accents on dark |
| `--color-deep` | `#780B20` | Crimson deep — CTA hover state |
| `--color-text` | `#F5F5F5` | Text primary |
| `--color-secondary` | `#B4B4B4` | Text secondary / body copy |
| `--color-muted` | `#858585` | Text muted — metadata only (large or non-essential) |

**Ratio target:** ~85% black/dark greys, ~10% white/greys, ~5% red.

### Red usage budget (binding)

Red is used ONLY for: primary CTA background, active navigation state, section /
chapter numbers, key keywords (e.g. "humanity" in the hero), timeline nodes and
the growing timeline rule, the scroll indicator and scroll-progress bar, hover
accents, and the brand rule under the wordmark. Body text is always white-family.

### Measured contrast ratios (WCAG 2.2)

Computed with the standard relative-luminance formula:

| Pair | Ratio | Verdict |
|---|---|---|
| `#F5F5F5` on `#080808` | 18.37 : 1 | AAA — body/headlines |
| `#F5F5F5` on `#101010` | 17.45 : 1 | AAA |
| `#F5F5F5` on `#141414` | 16.90 : 1 | AAA |
| `#B4B4B4` on `#080808` | 9.66 : 1 | AAA — secondary body text |
| `#B4B4B4` on `#141414` | 8.89 : 1 | AAA |
| `#858585` on `#080808` | 5.43 : 1 | AA — metadata only, never essential small text |
| `#858585` on `#141414` | 4.99 : 1 | AA — metadata only |
| `#FF354D` on `#080808` | 5.60 : 1 | AA — the only red used for text |
| `#FF354D` on `#101010` | 5.32 : 1 | AA |
| `#FF354D` on `#141414` | 5.15 : 1 | AA |
| `#FFFFFF` / `#F5F5F5` on `#C8102E` | 5.88 / 5.40 : 1 | AA — CTA label text |
| `#C8102E` on `#080808` | 3.40 : 1 | Large text / UI components only (≥ 3:1) — never body text |
| `#780B20` on `#080808` | 1.78 : 1 | Decorative/hover fill only, never text |

**Rule:** small red text is always `#FF354D` (highlight), never `#C8102E`.
`#C8102E` appears as fills, rules, nodes and large display accents.

## Typography

Fonts via `next/font/google` (unchanged families + one addition):

| Role | Font |
|---|---|
| Japanese body/headings | Noto Sans JP / Noto Serif JP (JP-specific glyphs; `lang` set per locale) |
| Latin body/headings | Inter / Playfair Display |
| Structural labels, numbers, nav meta | **IBM Plex Mono** (new; section numbers, chapter markers, badges, dates) |

Japanese quality: `word-break: auto-phrase`, `overflow-wrap: break-word`,
per-locale `lang` attributes, JP fonts declared first in the stacks so CJK
glyph mixing does not occur.

## Shape & space

- Border radius ≤ 2px everywhere (badges/inputs 0–2px). No rounded cards.
- Depth comes from hairline borders (`#292929`) and background steps
  (`#080808 → #101010 → #141414`), never from shadows or glassmorphism.
- Chapters alternate `#080808` / `#101010` backgrounds for rhythm.
- Accent glow in the hero is a single restrained radial crimson hairline —
  documented exception, not a decorative gradient field.

## Mosaic Resolution (refinement pass, 2026-12-06)

The site's signature graphic system. Concept: **"from field noise to
clarity"** — a mosaic that progressively resolves mirrors the research
process itself: a blurred field (地域課題の現場) brought into focus by
inquiry. Quiet, precise, premium — never decorative noise.

- **Hero mosaic** (`MosaicField.tsx`): two-layer SVG tile field. A coarse
  blurred layer dissolves while a fine 16×10 tile grid sharpens; ~5% of
  tiles carry the crimson family (mostly `#780B20`, rarely `#C8102E`).
  A crimson node-and-line "knowledge line" draws through the field as it
  resolves. Geometry is generated from a seeded PRNG (identical SSR/CSR).
- **Photo mosaic** (`PhotoMosaic.tsx`): the SFC visit photo is covered by an
  8×6 dark tile grid that clears in a diagonal sweep on scroll-in, then is
  removed from the DOM. The photograph itself is never filtered, tinted or
  altered — only the overlay animates.
- **Research cycle** (`ResearchCycle.tsx`): serpentine node-and-line SVG
  loop (8 numbered nodes, hairline connectors, one crimson return arc).
  On small screens it falls back to a mono-numbered list (SVG text would
  become illegibly small).
- **Project motifs** (`ProjectMotif.tsx`): one abstract hairline SVG mark
  per project (signal arcs / hex mesh / nested frames / steam waves),
  greys + a single crimson accent. Abstract geometry only.
- **Divider system** (`Section.tsx` → `Divider`): every section boundary is
  the same gesture — crimson segment (56px) + full-width hairline + mono
  index at the right end. Chapter headings add a crimson tick and strict
  mono/serif hierarchy.
- **Timeline nodes** are now crimson *rings* (border + inset dot) on a
  hairline axis; year headers carry a crimson segment and a mono entry count.

## Banned (enforced in review)

Large rounded cards, purple/blue neon, glassmorphism, pill-badge spam,
bento grids, particles, cursor followers, count-up numbers, generic AI
illustrations, stock photos, red body text, scrolljacking.
