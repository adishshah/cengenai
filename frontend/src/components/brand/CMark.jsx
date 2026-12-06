/* TEMPORARY BRAND STAND-IN.
   The official Cengen logo files (C symbol + wordmark screenshots) have not been
   delivered yet. This is a faithful reconstruction of the described mark — a blue
   C-shaped network symbol with connected nodes — built to the brand palette.
   Replace the files in this folder when the official assets arrive; every usage
   imports from here, so the swap is a single-file change. */

export const CMARK_VIEWBOX = 120;

/* outer arc nodes (deg) — C opens to the right; inner spine nodes for depth */
export const CMARK_OUTER_ANGLES = [50, 95, 140, 180, 220, 265, 310];
export const CMARK_INNER_ANGLES = [75, 140, 180, 220, 285];
export const CMARK_RADIUS_OUTER = 44;
export const CMARK_RADIUS_INNER = 26;

export function cmarkNode(angleDeg, radius, cx = 60, cy = 60) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(a), y: cy - radius * Math.sin(a) };
}

export const CMark = ({ size = 34, className = "", id = "cm" }) => {
  const outer = CMARK_OUTER_ANGLES.map((a) => cmarkNode(a, CMARK_RADIUS_OUTER));
  const inner = CMARK_INNER_ANGLES.map((a) => cmarkNode(a, CMARK_RADIUS_INNER));
  const center = { x: 60, y: 60 };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="Cengen AI symbol"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="20" y1="20" x2="100" y2="100">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1457D9" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id}-g)`} strokeWidth="1.6" opacity="0.85">
        {outer.map((p, i) => {
          const n = outer[(i + 1) % outer.length];
          if (i === outer.length - 1) return null;
          return <line key={`o${i}`} x1={p.x} y1={p.y} x2={n.x} y2={n.y} />;
        })}
        {inner.map((p, i) => (
          <line key={`c${i}`} x1={p.x} y1={p.y} x2={center.x} y2={center.y} opacity="0.5" />
        ))}
        <line x1={outer[0].x} y1={outer[0].y} x2={inner[0].x} y2={inner[0].y} opacity="0.6" />
        <line x1={outer[6].x} y1={outer[6].y} x2={inner[4].x} y2={inner[4].y} opacity="0.6" />
      </g>
      {outer.map((p, i) => (
        <circle key={`on${i}`} cx={p.x} cy={p.y} r="5.2" fill="#38BDF8" />
      ))}
      {inner.map((p, i) => (
        <circle key={`in${i}`} cx={p.x} cy={p.y} r="3.4" fill="#1457D9" />
      ))}
      <circle cx={center.x} cy={center.y} r="4.4" fill="#EAF3FF" />
    </svg>
  );
};

export const Wordmark = ({ className = "", markSize = 30 }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <CMark size={markSize} id="wm" />
    <span className="font-display font-extrabold tracking-[0.08em] text-white text-[1.02rem] leading-none">
      CENGEN <span className="text-sky">AI</span>
    </span>
  </span>
);
