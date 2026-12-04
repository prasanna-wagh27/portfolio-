/**
 * Small line drawings, animated with CSS only (no SMIL), so the
 * reduced-motion rule in globals.css can switch every one of them off.
 *
 * Paths use pathLength="100", so stroke-dasharray and stroke-dashoffset work in
 * percent of the path and nothing has to be measured in JS.
 *
 *   .dw      draws itself in once, when the surrounding <Reveal> comes into view
 *   .walker  a single dot that travels along its path, on a loop
 *   .pop     scales in once, after the drawing
 */

const INK = "#0d0d0d";
const LINE = "#d6d6d3";
const PINK = "#ff2e7e";

type D = { "--dd"?: string };
const delay = (ms: number) => ({ "--dd": `${ms}ms` }) as D as React.CSSProperties;

/** Hand-drawn underline for a phrase in the hero. */
export function Scribble() {
  return (
    <svg className="scrib-svg" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="dw now"
        style={delay(700)}
        pathLength={100}
        d="M3 11 C 40 5, 80 4, 120 7 S 175 12, 197 6"
        fill="none"
        stroke={PINK}
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Pin({ x, y, d }: { x: number; y: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="pop" style={delay(d)}>
        <path d="M0 0 C -9 -11, -9 -24, 0 -24 C 9 -24, 9 -11, 0 0 Z" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <circle cy="-15" r="3" fill={INK} />
      </g>
    </g>
  );
}

/** A route between three stops, with someone walking it. */
export function RouteDoodle() {
  const route = "M34 118 C 80 118, 84 52, 140 56 S 206 122, 252 90 S 292 40, 300 42";
  return (
    <svg className="doodle" viewBox="0 0 330 150" role="img" aria-label="A walking route between three stops">
      <path d={route} fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
      <path className="dw" pathLength={100} d={route} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" opacity="0.18" />
      <path className="walker" pathLength={100} d={route} fill="none" stroke={PINK} strokeWidth="9" strokeLinecap="round" />
      <Pin x={34} y={118} d={300} />
      <Pin x={140} y={56} d={550} />
      <Pin x={252} y={90} d={800} />
    </svg>
  );
}

/** An employer and a candidate, and the recruiter's introduction between them. */
export function MatchDoodle() {
  const arc = "M108 78 C 140 18, 190 18, 222 78";
  return (
    <svg className="doodle" viewBox="0 0 330 150" role="img" aria-label="A job and a candidate being matched">
      {/* the job */}
      <rect className="dw" pathLength={100} x="36" y="52" width="72" height="56" rx="10" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <rect className="dw" style={delay(250)} pathLength={100} x="58" y="72" width="28" height="20" rx="3" fill="none" stroke={INK} strokeWidth="1.5" />
      <path className="dw" style={delay(350)} pathLength={100} d="M66 72 V 67 H 78 V 72" fill="none" stroke={INK} strokeWidth="1.5" />
      {/* the person */}
      <rect className="dw" pathLength={100} x="222" y="52" width="72" height="56" rx="10" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <circle className="dw" style={delay(250)} pathLength={100} cx="258" cy="73" r="8" fill="none" stroke={INK} strokeWidth="1.5" />
      <path className="dw" style={delay(350)} pathLength={100} d="M243 98 C 245 86, 271 86, 273 98" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      {/* the introduction */}
      <path d={arc} fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
      <path className="walker" pathLength={100} d={arc} fill="none" stroke={PINK} strokeWidth="9" strokeLinecap="round" />
      <g transform="translate(165 33)">
        <g className="pop" style={delay(900)}>
          <circle r="12" fill={INK} />
          <path d="M-5 0 L-1.5 3.5 L5 -3.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

/** A loyalty card filling up with stamps, then starting again. */
export function StampDoodle() {
  const slots = Array.from({ length: 8 }, (_, i) => 74 + i * 26);
  return (
    <svg className="doodle" viewBox="0 0 330 150" role="img" aria-label="A loyalty card collecting stamps">
      <rect className="dw" pathLength={100} x="44" y="24" width="242" height="104" rx="14" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <text x="62" y="52" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1.4" fill="#6f6f6f">
        COFFEE CLUB
      </text>
      <text x="268" y="52" textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" fill="#a3a3a3">
        8 = FREE
      </text>
      {slots.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="90" r="9" fill="none" stroke={LINE} strokeWidth="1.5" strokeDasharray={i === 7 ? "2 3" : undefined} />
          <circle className="stamp" style={{ animationDelay: `${i * 450}ms` }} cx={x} cy="90" r="9" fill={i === 7 ? INK : PINK} />
        </g>
      ))}
    </svg>
  );
}

/** Builds a gear outline: `teeth` flat-topped teeth around a circle. */
function gearPath(cx: number, cy: number, rOut: number, rIn: number, teeth: number): string {
  const step = (Math.PI * 2) / teeth;
  const pt = (a: number, r: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    d += `${i === 0 ? "M" : "L"}${pt(a - step * 0.3, rIn)} L${pt(a - step * 0.18, rOut)} L${pt(a + step * 0.18, rOut)} L${pt(a + step * 0.3, rIn)} `;
    d += `A ${rIn} ${rIn} 0 0 1 ${pt(a + step * 0.7, rIn)} `;
  }
  return d + "Z";
}

/** From a gear to a pair of angle brackets: mechanical engineering, then software. */
export function GearToCode() {
  const path = "M122 84 C 160 40, 196 128, 236 84";
  return (
    <svg className="doodle edu-art" viewBox="0 0 360 170" role="img" aria-label="A gear turning into code brackets">
      <g className="spin">
        <path className="dw" pathLength={100} d={gearPath(72, 84, 36, 28, 10)} fill="#fff" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        <circle className="dw" style={delay(300)} pathLength={100} cx="72" cy="84" r="10" fill="none" stroke={INK} strokeWidth="1.5" />
      </g>

      <path d={path} fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
      <path className="walker slow" pathLength={100} d={path} fill="none" stroke={PINK} strokeWidth="9" strokeLinecap="round" />

      <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="dw" style={delay(600)} pathLength={100} d="M272 62 L252 84 L272 106" />
        <path className="dw" style={delay(800)} pathLength={100} d="M302 56 L286 112" />
        <path className="dw" style={delay(1000)} pathLength={100} d="M316 62 L336 84 L316 106" />
      </g>

      <text x="72" y="148" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.4" fill="#6f6f6f">
        2018
      </text>
      <text x="294" y="148" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.4" fill="#6f6f6f">
        2023
      </text>
    </svg>
  );
}
