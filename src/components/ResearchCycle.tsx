/**
 * Research cycle diagram (PROJECT CRIMSON refinement).
 * An elegant serpentine node-and-line SVG loop: eight numbered nodes flow
 * left→right along the top, curve down, return right→left along the bottom,
 * and close the loop with a crimson return arc on the left. Hairline strokes,
 * mono numerals, editorial labels — no boxes, no cards.
 * Server component; purely presentational.
 */

/** Split long labels onto two balanced lines so node labels never collide. */
function splitLabel(label: string): string[] {
  if (label.length <= 15) return [label];
  if (label.includes(" ")) {
    const words = label.split(" ");
    let best = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(" ").length;
      const b = words.slice(i).join(" ").length;
      if (Math.abs(a - b) < bestDiff) {
        bestDiff = Math.abs(a - b);
        best = i;
      }
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }
  const mid = Math.ceil(label.length / 2);
  return [label.slice(0, mid), label.slice(mid)];
}

export default function ResearchCycle({ steps }: { steps: string[] }) {
  // Node centres: top row y=58 (steps 0-3), bottom row y=202 (steps 4-7,
  // laid out right→left so the flow is continuous).
  const top = [80, 273, 467, 660];
  const bottom = [660, 467, 273, 80];
  const nodes = steps.map((label, i) => {
    const topRow = i < 4;
    const x = topRow ? top[i] : bottom[i - 4];
    const y = topRow ? 58 : 202;
    return { lines: splitLabel(label), x, y, topRow, n: i + 1 };
  });

  return (
    <svg
      viewBox="0 0 740 268"
      role="img"
      aria-label={steps.join(" → ")}
      className="h-auto w-full"
      focusable="false"
    >
      {/* connectors */}
      <g fill="none" stroke="#292929" strokeWidth="1">
        <path d="M80 58 H660" />
        <path d="M660 58 C 706 58, 706 202, 660 202" />
        <path d="M660 202 H80" />
      </g>
      {/* loop-closing return arc — the one crimson structural accent */}
      <path d="M80 202 C 34 202, 34 58, 80 58" fill="none" stroke="#c8102e" strokeWidth="1.25" />
      {/* direction ticks */}
      <g fill="#858585">
        <path d="M364 52 l10 6 -10 6 z" />
        <path d="M388 196 l-10 6 10 6 z" />
      </g>
      {/* nodes + labels */}
      {nodes.map(({ lines, x, y, topRow, n }) => (
        <g key={n}>
          <circle cx={x} cy={y} r="17" fill="#101010" stroke={n === 1 ? "#c8102e" : "#292929"} strokeWidth={n === 1 ? 1.5 : 1} />
          <text
            x={x}
            y={y + 4}
            textAnchor="middle"
            fill="#ff354d"
            fontSize="11"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
          >
            {String(n).padStart(2, "0")}
          </text>
          <text textAnchor="middle" fill="#f5f5f5" fontSize="12">
            {lines.map((line, li) => (
              <tspan key={li} x={x} y={topRow ? y - 30 - (lines.length - 1 - li) * 16 : y + 42 + li * 16}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}
    </svg>
  );
}
