/**
 * The hero drawing: the tour marketplace's request path set as a dot matrix.
 * Four portals at the top, one API across the middle, three stores below and a
 * worker off to the side, the same shape as the diagram on the case study.
 *
 * Generated rather than hand-placed, so the grid is exact. Every cell is a
 * square; what changes is its size. Inside a solid shape it is a full block,
 * inside an outlined shape the border is solid and the inside is a small dot,
 * and the background is a faint pinhead that fades out toward the edges.
 * A few pink cells walk down the connectors to suggest a request moving
 * through. They switch off under prefers-reduced-motion.
 */

const P = 6; // grid pitch
const COLS = 50;
const ROWS = 56;

type Shape = {
  c0: number;
  r0: number;
  c1: number;
  r1: number;
  kind: "outline" | "solid" | "stripes" | "dashed";
};

const SHAPES: Shape[] = [
  // portals
  { c0: 2, r0: 4, c1: 11, r1: 10, kind: "outline" },
  { c0: 14, r0: 4, c1: 23, r1: 10, kind: "outline" },
  { c0: 26, r0: 4, c1: 35, r1: 10, kind: "outline" },
  { c0: 38, r0: 4, c1: 47, r1: 10, kind: "outline" },
  // the API
  { c0: 2, r0: 18, c1: 47, r1: 27, kind: "solid" },
  // stores
  { c0: 2, r0: 32, c1: 15, r1: 41, kind: "stripes" },
  { c0: 18, r0: 32, c1: 31, r1: 41, kind: "stripes" },
  { c0: 34, r0: 32, c1: 47, r1: 41, kind: "stripes" },
  // worker, off the request path
  { c0: 34, r0: 46, c1: 47, r1: 51, kind: "dashed" },
];

/** Connector cells, as [col, row]. */
function connectors(): [number, number][] {
  const out: [number, number][] = [];
  const portalCentres = [6, 18, 30, 42];
  for (const c of portalCentres) for (let r = 11; r <= 13; r++) out.push([c, r]);
  for (let c = 6; c <= 42; c++) out.push([c, 14]);
  for (let r = 15; r <= 17; r++) out.push([24, r]);
  for (const c of [8, 24, 40]) for (let r = 28; r <= 31; r++) out.push([c, r]);
  for (let r = 42; r <= 45; r++) out.push([40, r]);
  return out;
}

/** The path a request takes, in order, for the pink packets. */
const PACKETS: [number, number][] = [
  [18, 11], [18, 13], [21, 14], [24, 15], [24, 17], [24, 28], [24, 30], [40, 42], [40, 44],
];

function cellKind(c: number, r: number): "full" | "inner" | "bg" {
  for (const s of SHAPES) {
    if (c < s.c0 || c > s.c1 || r < s.r0 || r > s.r1) continue;
    const edge = c === s.c0 || c === s.c1 || r === s.r0 || r === s.r1;
    if (s.kind === "solid") return "full";
    if (s.kind === "dashed") return edge && (c + r) % 2 === 0 ? "full" : edge ? "bg" : "inner";
    if (s.kind === "stripes") return edge || (r - s.r0) % 3 === 0 ? "full" : "inner";
    return edge ? "full" : "inner";
  }
  return "bg";
}

export default function HeroArt() {
  const conn = new Set(connectors().map(([c, r]) => `${c},${r}`));
  const full: string[] = [];
  const inner: string[] = [];
  const bg: { d: string; o: number }[] = [];

  const cx = COLS / 2;
  const cy = ROWS / 2;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = c * P + 3;
      const y = r * P + 3;
      const kind = conn.has(`${c},${r}`) ? "full" : cellKind(c, r);
      if (kind === "full") {
        full.push(`M${x - 2.1} ${y - 2.1}h4.2v4.2h-4.2z`);
      } else if (kind === "inner") {
        inner.push(`M${x - 1.1} ${y - 1.1}h2.2v2.2h-2.2z`);
      } else {
        // fade the background toward the edges so the drawing has no hard frame
        const dist = Math.hypot((c - cx) / cx, (r - cy) / cy);
        const o = Math.max(0, 1 - dist * 0.9);
        if (o > 0.08) bg.push({ d: `M${x - 0.6} ${y - 0.6}h1.2v1.2h-1.2z`, o: Math.round(o * 10) / 10 });
      }
    }
  }

  // group the background by opacity to keep the path count small
  const bgGroups = new Map<number, string[]>();
  for (const b of bg) bgGroups.set(b.o, [...(bgGroups.get(b.o) ?? []), b.d]);

  return (
    <svg
      className="art"
      viewBox={`0 0 ${COLS * P} ${ROWS * P}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Dot matrix drawing of four portals feeding one API, which sits over three data stores and a background worker."
    >
      {[...bgGroups.entries()].map(([o, ds]) => (
        <path key={o} fill="#0d0d0d" opacity={o * 0.35} d={ds.join("")} />
      ))}
      <path fill="#a3a3a3" d={inner.join("")} />
      <path fill="#111" d={full.join("")} />
      {PACKETS.map(([c, r], i) => (
        <rect
          key={i}
          className="packet"
          x={c * P + 3 - 2.4}
          y={r * P + 3 - 2.4}
          width="4.8"
          height="4.8"
          fill="#ff2e7e"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </svg>
  );
}
