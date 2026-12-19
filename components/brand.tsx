import type { CSSProperties } from "react";
import { MARK_BAND, MARK_STONE, WORDMARK } from "./brand-paths";

/* ------------------------------------------------------------------ */
/*  SENTE 标志与完整标志：形状、间距、字标全部取自 VI 手册矢量。        */
/* ------------------------------------------------------------------ */
export function SenteMark({
  className,
  color = "var(--color-green)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 88.13 61.1"
      className={className}
      role="img"
      aria-label="先手就职 SENTE"
      fill={color}
    >
      <path d={MARK_BAND} />
      <circle {...MARK_STONE} />
    </svg>
  );
}

/* 完整标志：图形 + SENTE / CAREER / 先手就職（字标已转曲，颜色随 tone） */
export function SenteLockup({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "paper";
}) {
  return (
    <svg
      viewBox="0 0 188.1 61.1"
      className={`${className ?? "h-9 w-auto"} ${tone === "ink" ? "text-ink" : "text-white"}`}
      role="img"
      aria-label="SENTE CAREER 先手就職"
    >
      <g fill="var(--color-green)">
        <path d={MARK_BAND} />
        <circle {...MARK_STONE} />
      </g>
      <path d={WORDMARK} fill="currentColor" />
    </svg>
  );
}

/* 落子 - a single placed go stone */
export function Stone({
  className,
  variant = "green",
  style,
}: {
  className?: string;
  variant?: "green" | "white" | "black";
  style?: CSSProperties;
}) {
  const bg =
    variant === "green"
      ? "radial-gradient(circle at 34% 28%, #4dff9e, var(--color-green) 62%, #0f9b53)"
      : variant === "white"
        ? "radial-gradient(circle at 34% 28%, #ffffff, #d7d2c4)"
        : "radial-gradient(circle at 34% 28%, #3a3b42, #0b0c0f)";
  return (
    <span
      className={`block rounded-full ${className ?? ""}`}
      style={{ background: bg, ...style }}
      aria-hidden
    />
  );
}

/* ------------------------------------------------------------------ */
/*  CheckerWave — faithful reproduction of the VI / deck motif:         */
/*  stacked green bands that step up/down at aligned seams, interlocking */
/*  with the white gaps into a woven checkerboard of rounded squares.    */
/* ------------------------------------------------------------------ */
export function CheckerWave({
  className,
  color = "var(--color-green)",
  lanes = 5,
  style,
}: {
  className?: string;
  color?: string;
  lanes?: number;
  style?: CSSProperties;
}) {
  const c = 70; // cell size (ribbon thickness = gap = step drop)
  const flat = c * 1.45; // flat run before each step
  const s = c * 0.62; // short, steep S-step (as in the deck)
  const P = flat + s; // horizontal period of one step
  const e = s * 0.62; // long handles => rounded shoulders
  const W = Math.round(7.4 * c); // ~518
  const phase = flat * 0.5;
  // number of S-steps a ribbon makes across W => how far it falls
  let steps = 0;
  for (let x = phase; x < W; x += P) steps++;
  const drop = steps * c;
  // a finite bundle of `lanes` ribbons => descending parallelogram, as in the deck
  const H = (2 * lanes - 1) * c + drop;

  // one descending-staircase ribbon (thickness c) as a closed path
  const ribbon = (startY: number, phase: number) => {
    // top-edge anchors: [x, y, isCurve(from previous)]
    const a: [number, number, boolean][] = [[0, startY, false]];
    let x = phase > 0 ? phase : 0;
    let y = startY;
    if (phase > 0) a.push([phase, y, false]);
    while (x < W) {
      const xe = Math.min(x + s, W);
      a.push([xe, y + c, true]); // S-curve down by c
      y += c;
      x = xe;
      if (x >= W) break;
      const xf = Math.min(x + flat, W);
      a.push([xf, y, false]); // flat run
      x = xf;
    }
    if (a[a.length - 1][0] < W) a.push([W, y, false]);

    // forward (top edge)
    let d = `M${a[0][0]} ${a[0][1].toFixed(1)}`;
    for (let i = 1; i < a.length; i++) {
      const [x1, y1] = a[i - 1];
      const [x2, y2, curve] = a[i];
      d += curve
        ? ` C${(x1 + (x2 - x1) * 0.0 + e).toFixed(1)} ${y1.toFixed(1)} ${(x2 - e).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
        : ` L${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
    // reverse (bottom edge, offset +c)
    const last = a[a.length - 1];
    d += ` L${last[0].toFixed(1)} ${(last[1] + c).toFixed(1)}`;
    for (let i = a.length - 1; i > 0; i--) {
      const [x1, y1] = a[i - 1];
      const [x2, y2, curve] = a[i];
      d += curve
        ? ` C${(x2 - e).toFixed(1)} ${(y2 + c).toFixed(1)} ${(x1 + e).toFixed(1)} ${(y1 + c).toFixed(1)} ${x1.toFixed(1)} ${(y1 + c).toFixed(1)}`
        : ` L${x1.toFixed(1)} ${(y1 + c).toFixed(1)}`;
    }
    return d + " Z";
  };

  const paths: string[] = [];
  // parallel ribbons spaced 2 cells apart, all stepping at the same x:
  // each row alternates green/white => the deck checkerboard
  for (let k = 0; k < lanes; k++) paths.push(ribbon(k * 2 * c, phase));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={style}
      fill={color}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
