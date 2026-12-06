/**
 * Per-project abstract motifs (PROJECT CRIMSON refinement).
 * Minimal hairline SVG marks — one per project — in dark greys with a single
 * crimson accent. Abstract geometry only: no clip-art, no literal
 * illustration, no imagery. Server component, decorative (aria-hidden).
 *
 *  mimamori            — concentric signal arcs around a watching point
 *  naft                — hexagonal mesh with one verified node
 *  culture-fitting-room— nested fitting frames with a crimson seam line
 *  kitakata-ramen      — rising steam waves over a bowl arc
 */
const HAIR = "#333333";
const FAINT = "#262626";

export default function ProjectMotif({ slug, className = "" }: { slug: string; className?: string }) {
  const common = {
    viewBox: "0 0 120 80",
    className,
    "aria-hidden": true,
    focusable: false,
  } as const;

  if (slug === "mimamori") {
    return (
      <svg {...common}>
        <g fill="none" stroke={HAIR} strokeWidth="1">
          <path d="M18 62 A 46 46 0 0 1 110 62" />
          <path d="M32 62 A 32 32 0 0 1 96 62" stroke={FAINT} />
          <path d="M46 62 A 18 18 0 0 1 82 62" />
        </g>
        <circle cx="64" cy="62" r="3.5" fill="#c8102e" />
        <path d="M64 62 L96 30" stroke="#c8102e" strokeWidth="1" opacity="0.65" />
        <circle cx="96" cy="30" r="2.5" fill="none" stroke={HAIR} strokeWidth="1" />
      </svg>
    );
  }
  if (slug === "naft") {
    const hex = (cx: number, cy: number, r: number, stroke: string) => {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(" ");
      return <polygon key={`${cx}-${cy}`} points={pts} fill="none" stroke={stroke} strokeWidth="1" />;
    };
    return (
      <svg {...common}>
        {hex(34, 30, 17, HAIR)}
        {hex(64, 30, 17, FAINT)}
        {hex(94, 30, 17, HAIR)}
        {hex(49, 56, 17, FAINT)}
        {hex(79, 56, 17, HAIR)}
        <circle cx="64" cy="30" r="3.5" fill="#c8102e" />
        <path d="M64 30 L79 56" stroke="#c8102e" strokeWidth="1" opacity="0.65" />
      </svg>
    );
  }
  if (slug === "culture-fitting-room") {
    return (
      <svg {...common}>
        <g fill="none" stroke={HAIR} strokeWidth="1">
          <rect x="22" y="10" width="76" height="60" />
          <rect x="34" y="20" width="52" height="40" stroke={FAINT} />
          <rect x="46" y="29" width="28" height="22" />
        </g>
        <path d="M60 10 V70" stroke="#c8102e" strokeWidth="1.25" />
        <circle cx="60" cy="40" r="2.5" fill="#c8102e" />
      </svg>
    );
  }
  // kitakata-ramen — steam waves over a bowl arc
  return (
    <svg {...common}>
      <g fill="none" stroke={HAIR} strokeWidth="1">
        <path d="M38 12 q5 6 0 12 q-5 6 0 12" />
        <path d="M60 8 q5 6 0 12 q-5 6 0 12" stroke={FAINT} />
        <path d="M82 12 q5 6 0 12 q-5 6 0 12" />
      </g>
      <path d="M24 50 A 38 20 0 0 0 96 50" fill="none" stroke="#c8102e" strokeWidth="1.25" />
      <path d="M18 50 H102" stroke={HAIR} strokeWidth="1" />
      <path d="M44 66 H76" stroke={FAINT} strokeWidth="1" />
    </svg>
  );
}
