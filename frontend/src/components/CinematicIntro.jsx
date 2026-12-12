import { useCallback, useEffect, useRef, useState } from "react";
import { CMark } from "@/components/brand/CMark";

/* Signature opening: the C network emerges, activates, transforms into a
   neural brain, then hands over to the Cengen AI identity.
   Canvas 2D engine — no WebGL dependency, DPR-clamped, single rAF loop. */

/* Choreography timeline. Every stage below is authored in these "timeline"
   milliseconds; the real clock is mapped onto it by timelineAt() so the whole
   sequence plays in REAL_TOTAL ms without touching the drawing code. */
const T = {
  VOID_END: 1100,
  EMERGE_END: 2600,
  ACTIVATE_END: 4300,
  TRANSFORM_END: 6300,
  ALIVE_END: 8200,
  REVEAL_END: 9600,
  TOTAL: 10200,
};

/* [real ms, timeline ms] — the empty opening and the idle "alive" stretch are
   compressed hardest; the C build-up, brain morph and brand reveal keep the
   most screen time. */
const REAL_TOTAL = 2100;
const KEYFRAMES = [
  [0, 0],
  [150, T.VOID_END],
  [650, T.EMERGE_END],
  [1000, T.ACTIVATE_END],
  [1450, T.TRANSFORM_END],
  [1650, T.TOTAL - 1900], // brand reveal appears
  [REAL_TOTAL, T.TOTAL],
];
const timelineAt = (real) => {
  if (real <= 0) return 0;
  for (let i = 1; i < KEYFRAMES.length; i++) {
    const [r1, t1] = KEYFRAMES[i];
    if (real <= r1) {
      const [r0, t0] = KEYFRAMES[i - 1];
      return t0 + ((real - r0) / (r1 - r0)) * (t1 - t0);
    }
  }
  return T.TOTAL;
};

const FADE_MS = 320; // overlay fade-out after finish(); matches duration-300
/* Hard safety net: dismiss even if requestAnimationFrame never runs
   (background tab, throttled or headless renderer) or drawing throws. */
const FAILSAFE_MS = REAL_TOTAL + 1200;

const MAX_PULSES = 26;
const EASE = (t) => (t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3));

function buildCNodes(R) {
  const nodes = [];
  const N_OUT = 13;
  for (let i = 0; i < N_OUT; i++) {
    const a = ((50 + (260 * i) / (N_OUT - 1)) * Math.PI) / 180;
    nodes.push({ x: Math.cos(a) * R, y: -Math.sin(a) * R, r: 4.6 });
  }
  const N_IN = 8;
  for (let i = 0; i < N_IN; i++) {
    const a = ((70 + (220 * i) / (N_IN - 1)) * Math.PI) / 180;
    nodes.push({ x: Math.cos(a) * R * 0.58, y: -Math.sin(a) * R * 0.58, r: 3.2 });
  }
  nodes.push({ x: 0, y: 0, r: 3.8 });
  for (let i = 0; i < N_OUT - 1; i++) {
    const mid = (i + 0.5) / N_OUT;
    const a = ((50 + 260 * mid) * Math.PI) / 180;
    nodes.push({ x: Math.cos(a) * R * 0.79, y: -Math.sin(a) * R * 0.79, r: 2.6 });
  }
  return nodes;
}

function buildBrain(R) {
  const inside = (x, y) => {
    const e1 =
      ((x + 0.05 * R) ** 2) / (0.74 * R) ** 2 + ((y - 0.04 * R) ** 2) / (0.54 * R) ** 2;
    const e2 =
      ((x - 0.52 * R) ** 2) / (0.3 * R) ** 2 + ((y - 0.04 * R) ** 2) / (0.4 * R) ** 2;
    const e3 =
      ((x + 0.42 * R) ** 2) / (0.32 * R) ** 2 + ((y - 0.66 * R) ** 2) / (0.24 * R) ** 2;
    const e4 = ((x - 0.1 * R) ** 2) / (0.1 * R) ** 2 + ((y - 0.86 * R) ** 2) / (0.16 * R) ** 2;
    return e1 < 1 || e2 < 1 || e3 < 1 || e4 < 1;
  };
  const pts = [];
  let guard = 0;
  while (pts.length < 150 && guard++ < 6000) {
    const x = (Math.random() * 2 - 1) * R;
    const y = (Math.random() * 2 - 1) * R;
    if (inside(x, y)) {
      pts.push({ x, y, z: (Math.random() * 2 - 1) * 0.26 * R });
    }
  }
  const edges = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      if (dx * dx + dy * dy < (0.32 * R) ** 2) edges.push([i, j]);
    }
  }
  return { pts, edges };
}

export default function CinematicIntro({ onDone }) {
  const canvasRef = useRef(null);
  const progressRef = useRef(null);
  const [phase, setPhase] = useState(0); // 0 engine, 1 leaving
  const [showReveal, setShowReveal] = useState(false);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  const leaveTimerRef = useRef(0);

  // Always call the latest onDone without restarting the animation.
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase(1);
    leaveTimerRef.current = window.setTimeout(() => onDoneRef.current?.(), FADE_MS);
  }, []);

  useEffect(() => () => clearTimeout(leaveTimerRef.current), []);

  // Timer-based fail-safe, independent of the canvas loop.
  useEffect(() => {
    const t = window.setTimeout(finish, FAILSAFE_MS);
    return () => clearTimeout(t);
  }, [finish]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Respect reduced-motion: show the brand reveal briefly, no animation.
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShowReveal(true);
      const t = setTimeout(finish, 900);
      return () => clearTimeout(t);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setShowReveal(true);
      const t = setTimeout(finish, 900);
      return () => clearTimeout(t);
    }

    let W = 0;
    let H = 0;
    let dpr = 1;
    let R = 100;

    let cNodes = [];
    let cEdges = [];
    let brain = { pts: [], edges: [] };
    let rotated = []; // per-frame rotated/projected brain points
    let morph = []; // index in cNodes -> index in brain.pts
    let bloom = []; // remaining brain points: {point, parent, delay}
    const pulses = [];

    const build = () => {
      cNodes = buildCNodes(R); // 0-12 outer arc, 13-20 inner ring, 21 center, 22-33 mid-arc
      cEdges = [];
      for (let i = 0; i < 12; i++) cEdges.push([i, i + 1]); // open arc — no wrap, keeps the C
      for (let i = 0; i < 8; i++) cEdges.push([13 + i, 21]); // inner nodes to centre
      for (let m = 0; m < 12; m++) {
        cEdges.push([22 + m, m]); // mid nodes bridge their outer neighbours
        cEdges.push([22 + m, m + 1]);
      }
      brain = buildBrain(R);
      rotated = brain.pts.map(() => ({ x: 0, y: 0 }));

      const idx = brain.pts.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      morph = [];
      for (let i = 0; i < cNodes.length && i < idx.length; i++) morph[i] = idx[i];

      bloom = [];
      const used = new Set(morph);
      let bi = 0;
      const parents = Math.max(1, morph.length);
      for (let p = 0; p < brain.pts.length; p++) {
        if (!used.has(p)) {
          bloom.push({ point: p, parent: bi++ % parents, delay: 0.1 + Math.random() * 0.55 });
        }
      }
      pulses.length = 0;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.21;
      build();
    };

    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    let raf = 0;
    let last = 0;
    let revealShown = false;

    const randomEdge = () => brain.edges[Math.floor(Math.random() * brain.edges.length)];

    const frame = (now) => {
      const real = now - start;
      if (real >= REAL_TOTAL) {
        if (progressRef.current) progressRef.current.style.width = "100%";
        finish();
        return; // stop the loop — nothing left to draw
      }
      raf = requestAnimationFrame(frame);
      if (real - last < 8) return; // cap ~120fps
      last = real;
      const t = timelineAt(real);

      if (progressRef.current) {
        progressRef.current.style.width = `${(real / REAL_TOTAL) * 100}%`;
      }

      const cx = W * 0.5;
      const cy = H * 0.52;

      /* background */
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#071B33";
      ctx.fillRect(0, 0, W, H);
      const glowPulse = 0.16 + 0.05 * Math.sin(t / 700);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 3.2);
      g.addColorStop(0, `rgba(20,87,217,${glowPulse + 0.14 * EASE((t - 200) / 900)})`);
      g.addColorStop(1, "rgba(20,87,217,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      const transformT = EASE((t - T.ACTIVATE_END) / (T.TRANSFORM_END - T.ACTIVATE_END));
      const rotRamp = t > T.TRANSFORM_END * 0.7 ? 1 : t / (T.TRANSFORM_END * 0.7);
      const rotY = 0.38 * Math.sin(t / 2400) * rotRamp;
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const revealFade = 1 - EASE((t - (T.TOTAL - 1700)) / 1700);

      if (!revealShown && t > T.TOTAL - 1900 && !doneRef.current) {
        revealShown = true;
        setShowReveal(true);
      }

      // One shared rotation/projection for every brain-space element, so
      // nodes, edges, bloom dots and pulses always line up.
      if (transformT > 0) {
        for (let i = 0; i < brain.pts.length; i++) {
          const p = brain.pts[i];
          const xr = p.x * cosR - p.z * sinR;
          const zr = p.x * sinR + p.z * cosR;
          const s = 1 + zr / (R * 4);
          rotated[i].x = xr * s;
          rotated[i].y = p.y * s;
        }
      }

      /* C edges */
      const cEdgeAlpha =
        t < T.EMERGE_END
          ? EASE((t - T.VOID_END * 0.6) / (T.EMERGE_END - T.VOID_END * 0.6))
          : 1 - EASE((t - T.ACTIVATE_END) / 900);
      if (cEdgeAlpha > 0.01) {
        ctx.strokeStyle = "rgba(56,189,248,0.5)";
        ctx.lineWidth = 1.4;
        cEdges.forEach(([a, b], i) => {
          const stagger = EASE((t - T.VOID_END * 0.6 - i * 60) / 500);
          if (stagger <= 0) return;
          const pa = cNodes[a];
          const pb = cNodes[b];
          ctx.globalAlpha = cEdgeAlpha * stagger;
          ctx.beginPath();
          ctx.moveTo(cx + pa.x, cy + pa.y);
          ctx.lineTo(cx + pb.x, cy + pb.y);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }

      /* brain edges */
      const brainAlpha = transformT > 0.25 ? EASE((transformT - 0.25) / 0.75) * revealFade : 0;
      if (brainAlpha > 0) {
        ctx.strokeStyle = "rgba(56,189,248,0.3)";
        ctx.lineWidth = 1;
        brain.edges.forEach(([a, b], i) => {
          const stagger = EASE((transformT - 0.25 - (i % 40) / 160) / 0.4);
          if (stagger <= 0) return;
          ctx.globalAlpha = brainAlpha * stagger * 0.8;
          const pa = rotated[a];
          const pb = rotated[b];
          ctx.beginPath();
          ctx.moveTo(cx + pa.x, cy + pa.y);
          ctx.lineTo(cx + pb.x, cy + pb.y);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }

      /* C nodes (morph into brain nodes) */
      cNodes.forEach((n, i) => {
        const born = EASE((t - T.VOID_END * 0.6 - i * 55) / 620);
        if (born <= 0) return;
        const target = transformT > 0 && morph[i] != null ? rotated[morph[i]] : null;
        const px = target ? n.x + (target.x - n.x) * transformT : n.x;
        const py = target ? n.y + (target.y - n.y) * transformT : n.y;
        const activate = EASE((t - T.EMERGE_END - (i % 7) * 130) / 420);
        const radius = n.r * (0.8 + 0.5 * activate) * born * (1 - transformT * (target ? 0.55 : 1));
        ctx.beginPath();
        ctx.arc(cx + px, cy + py, Math.max(0.4, radius), 0, Math.PI * 2);
        ctx.fillStyle = activate > 0.4 ? "#38BDF8" : "#1457D9";
        ctx.globalAlpha = revealFade * Math.min(1, born + 0.2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      /* blooming brain nodes */
      if (transformT > 0.2) {
        ctx.fillStyle = "#7DD6FC";
        for (let k = 0; k < bloom.length; k++) {
          const info = bloom[k];
          const bt = EASE((transformT - 0.2 - info.delay) / 0.45);
          if (bt <= 0) continue;
          const parent = cNodes[info.parent];
          const dest = rotated[info.point];
          const px = parent.x + (dest.x - parent.x) * bt;
          const py = parent.y + (dest.y - parent.y) * bt;
          ctx.beginPath();
          ctx.arc(cx + px, cy + py, 1.6 + 1.2 * bt, 0, Math.PI * 2);
          ctx.globalAlpha = revealFade * bt * 0.9;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      /* travelling pulses — only once the brain network is visible */
      if (brainAlpha > 0 && t < T.REVEAL_END && brain.edges.length) {
        if (pulses.length < MAX_PULSES && Math.random() < 0.35) {
          // per-frame speed, scaled up to suit the compressed timeline
          pulses.push({ edge: randomEdge(), t: 0, speed: 0.02 + Math.random() * 0.025 });
        }
        ctx.fillStyle = "rgba(125,214,252,0.95)";
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.t += p.speed;
          if (p.t >= 1) {
            p.edge = randomEdge();
            p.t = 0;
          }
          const pa = rotated[p.edge[0]];
          const pb = rotated[p.edge[1]];
          const x = pa.x + (pb.x - pa.x) * p.t;
          const y = pa.y + (pb.y - pa.y) * p.t;
          ctx.beginPath();
          ctx.arc(cx + x, cy + y, 1.8, 0, Math.PI * 2);
          ctx.globalAlpha = brainAlpha;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [finish]);

  const leaving = phase === 1;

  return (
    <div
      className={`intro-root transition-opacity duration-300 ${leaving ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      aria-label="Cengen AI brand introduction"
      role="region"
    >
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
      <button
        type="button"
        onClick={finish}
        aria-label="Skip intro and go to the website"
        data-testid="skip-cinematic-intro-button"
        className="intro-skip rounded-md border border-white/25 bg-navy/60 px-4 py-2 font-body text-xs font-semibold text-white/90 backdrop-blur transition hover:border-white hover:text-white"
      >
        Skip intro
      </button>
      <div ref={progressRef} className="intro-progress" style={{ width: "0%" }} data-testid="intro-progress-bar" />
      {showReveal && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6" data-testid="intro-brand-reveal">
          <CMark size={72} id="intro" />
          <p className="font-display text-3xl font-extrabold tracking-[0.18em] text-white sm:text-4xl">
            CENGEN <span className="text-sky">AI</span>
          </p>
          <p className="font-body font-medium text-[13px] text-soft">
            Practical AI systems · Surat, Gujarat
          </p>
        </div>
      )}
    </div>
  );
}