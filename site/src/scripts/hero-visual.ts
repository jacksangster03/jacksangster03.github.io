// Signature hero visual. Canvas 2D, pseudo-3D point cloud, no dependencies.
// Mode 'brain': a procedural particle brain that assembles on load, floats, turns towards the
// cursor and shows pulses travelling along short connections.
// Mode 'morph': the same particles cycle brain → DNA helix → molecular lattice → neural
// network → data surface → brain.
// Reduced motion: one static frame, no loop.

export type Mode = 'brain' | 'morph';

type V3 = [number, number, number];
const TAU = Math.PI * 2;

// Deterministic PRNG so the shape is identical on every load.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function brainPoints(n: number, rand: () => number): V3[] {
  const pts: V3[] = [];
  const cerebellum = Math.floor(n * 0.12);
  let made = 0;
  while (made < n - cerebellum) {
    const side = made % 2 === 0 ? 1 : -1;
    const u = rand() * 2 - 1, phi = rand() * TAU;
    const r = Math.sqrt(1 - u * u);
    let x = r * Math.cos(phi), y = u, z = r * Math.sin(phi);
    // gyri and sulci: a folded field over the surface; grooves are sampled sparsely so they read as dark lines
    const g = Math.sin(9 * phi + 3 * u * Math.PI) * Math.cos(5 * u * Math.PI + 0.6 * phi) + 0.35 * Math.sin(17 * phi + 2 * u);
    if (g < -0.45 && rand() > 0.22) continue;
    const w = 1 + 0.045 * g;
    x *= 0.5 * w; y *= 0.64 * w; z *= 0.84 * w;
    // flatten the underside, taper the back, lift the frontal lobe a little
    if (y < -0.12) y = -0.12 + (y + 0.12) * 0.7;
    if (z < -0.3) y -= (-(z + 0.3)) * 0.2;
    if (z > 0.45) y += (z - 0.45) * 0.12;
    // medial surface flattened against the longitudinal fissure
    if (side * x < 0.08) x = side * (0.08 + Math.abs(x) * 0.3);
    pts.push([x + side * 0.25, y, z]);
    made++;
  }
  for (let i = 0; i < cerebellum; i++) {
    const u = rand() * 2 - 1, phi = rand() * TAU;
    const r = Math.sqrt(1 - u * u);
    const w = 1 + 0.06 * Math.sin(14 * phi);
    pts.push([r * Math.cos(phi) * 0.34 * w, u * 0.19 - 0.42, r * Math.sin(phi) * 0.24 * w - 0.5]);
  }
  return pts;
}

function dnaPoints(n: number, rand: () => number): V3[] {
  const pts: V3[] = [];
  const turns = 2.6, R = 0.34, H = 2.1;
  const rungs = 26, rungShare = 0.3;
  const onRungs = Math.floor(n * rungShare);
  for (let i = 0; i < n - onRungs; i++) {
    const t = i / (n - onRungs);
    const a = t * turns * TAU + (i % 2 ? Math.PI : 0);
    pts.push([Math.cos(a) * R, (t - 0.5) * H, Math.sin(a) * R]);
  }
  for (let i = 0; i < onRungs; i++) {
    const k = i % rungs, t = (k + 0.5) / rungs, a = t * turns * TAU, s = rand();
    const x0 = Math.cos(a) * R, z0 = Math.sin(a) * R;
    pts.push([x0 - 2 * x0 * s, (t - 0.5) * H, z0 - 2 * z0 * s]);
  }
  return pts;
}

function latticePoints(n: number, rand: () => number): V3[] {
  // diamond-cubic lattice (carbon), atoms plus points along bonds: reads as a molecular structure
  const pts: V3[] = [];
  const a = 0.42, cells = 2, atoms: V3[] = [];
  const basis: V3[] = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0], [.25, .25, .25], [.25, .75, .75], [.75, .25, .75], [.75, .75, .25]];
  for (let i = -cells; i < cells; i++) for (let j = -cells; j < cells; j++) for (let k = -cells; k < cells; k++)
    for (const b of basis) atoms.push([(i + b[0]) * a, (j + b[1]) * a, (k + b[2]) * a]);
  const keep = atoms.filter((p) => Math.hypot(p[0], p[1] + 0.1, p[2]) < 0.95);
  const bonds: [V3, V3][] = [];
  for (let i = 0; i < keep.length; i++) for (let j = i + 1; j < keep.length; j++) {
    const d = Math.hypot(keep[i][0] - keep[j][0], keep[i][1] - keep[j][1], keep[i][2] - keep[j][2]);
    if (d < a * 0.45) bonds.push([keep[i], keep[j]]);
  }
  for (let i = 0; i < n; i++) {
    if (i % 3 === 0 || bonds.length === 0) { const p = keep[i % keep.length]; pts.push([p[0] + (rand() - .5) * .02, p[1] + (rand() - .5) * .02, p[2] + (rand() - .5) * .02]); }
    else { const [p, q] = bonds[i % bonds.length]; const s = rand(); pts.push([p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, p[2] + (q[2] - p[2]) * s]); }
  }
  return pts;
}

function networkPoints(n: number, rand: () => number): V3[] {
  const pts: V3[] = [];
  const layers = [4, 7, 9, 7, 3];
  const nodes: V3[][] = layers.map((count, li) => Array.from({ length: count }, (_, k) => [
    (li / (layers.length - 1) - 0.5) * 2.0,
    (k - (count - 1) / 2) * (1.5 / Math.max(...layers)),
    Math.sin(k * 1.7 + li) * 0.12,
  ] as V3));
  const edges: [V3, V3][] = [];
  for (let li = 0; li < layers.length - 1; li++) for (const p of nodes[li]) for (const q of nodes[li + 1]) edges.push([p, q]);
  const all = nodes.flat();
  for (let i = 0; i < n; i++) {
    if (i % 4 === 0) { const p = all[i % all.length]; const r = 0.035 * Math.sqrt(rand()), a = rand() * TAU; pts.push([p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, p[2]]); }
    else { const [p, q] = edges[(i * 7919) % edges.length]; const s = rand(); pts.push([p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, p[2] + (q[2] - p[2]) * s]); }
  }
  return pts;
}

function surfacePoints(n: number): V3[] {
  const pts: V3[] = [];
  const side = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < n; i++) {
    const gx = (i % side) / (side - 1) - 0.5, gz = Math.floor(i / side) / (side - 1) - 0.5;
    const x = gx * 2.2, z = gz * 2.2;
    const y = 0.32 * Math.sin(2.4 * x) * Math.cos(2.4 * z) + 0.1 * Math.cos(5 * x);
    pts.push([x, y - 0.1, z]);
  }
  return pts;
}

export function mount(canvas: HTMLCanvasElement, mode: Mode, opts: { accent: string; mint: string; ink: string }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const N = mode === 'brain' ? 2600 : 2200;
  const rand = rng(20261128);

  const brain = brainPoints(N, rand);
  const shapes: V3[][] = mode === 'morph' ? [brain, dnaPoints(N, rand), latticePoints(N, rand), networkPoints(N, rand), surfacePoints(N)] : [brain];

  // assembly start: scattered shell
  const cur: V3[] = brain.map(() => { const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u) * 2.6; return [r * Math.cos(phi), u * 2.6, r * Math.sin(phi)] as V3; });
  const from: V3[] = cur.map((p) => [...p] as V3);
  let target = brain;
  let shapeIdx = 0;
  const delay = new Float32Array(N).map((_, i) => ((i * 2654435761) >>> 0) % 1000 / 1000);

  // short connections on the brain for pulses (sampled, computed once)
  const links: [number, number][] = [];
  if (mode === 'brain') {
    const sample = 520;
    for (let s = 0; s < sample; s++) {
      const i = Math.floor((s / sample) * N);
      let best = -1, bd = 1e9, second = -1, sd = 1e9;
      for (let j = 0; j < N; j += 3) {
        if (j === i) continue;
        const d = (brain[i][0] - brain[j][0]) ** 2 + (brain[i][1] - brain[j][1]) ** 2 + (brain[i][2] - brain[j][2]) ** 2;
        if (d < bd) { second = best; sd = bd; best = j; bd = d; } else if (d < sd) { second = j; sd = d; }
      }
      if (best >= 0 && bd < 0.02) links.push([i, best]);
      if (second >= 0 && sd < 0.02) links.push([i, second]);
    }
  }
  type Pulse = { a: number; b: number; t: number; chain: number };
  const pulses: Pulse[] = [];

  let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
    canvas.width = w * dpr; canvas.height = h * dpr;
    cx = w / 2; cy = h / 2; scale = Math.min(w, h) * (mode === 'brain' ? 0.46 : 0.4);
  };
  resize();
  const ro = new ResizeObserver(() => { resize(); if (reduce) drawStatic(); });
  ro.observe(canvas);

  // pointer
  let px = 0, py = 0, tx = 0, ty = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onLeave = () => { tx = 0; ty = 0; };
  const host = canvas.closest<HTMLElement>('[data-hero]') ?? canvas;
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);

  // morph schedule
  const HOLD = 3800, MORPH = 1700, ASSEMBLE = 1600;
  let phaseStart = performance.now();
  let morphing = true; // first phase is the assembly
  let morphT0 = phaseStart, morphDur = ASSEMBLE;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const proj = new Float32Array(N * 3);
  const order = new Uint16Array(N).map((_, i) => i);

  function step(now: number) {
    // morph progress
    if (morphing) {
      const k = Math.min(1, (now - morphT0) / morphDur);
      let done = true;
      for (let i = 0; i < N; i++) {
        const d = delay[i] * 0.35;
        const e = ease(Math.min(1, Math.max(0, (k - d) / (1 - d))));
        if (e < 1) done = false;
        cur[i][0] = from[i][0] + (target[i][0] - from[i][0]) * e;
        cur[i][1] = from[i][1] + (target[i][1] - from[i][1]) * e;
        cur[i][2] = from[i][2] + (target[i][2] - from[i][2]) * e;
      }
      if (done) { morphing = false; phaseStart = now; }
    } else if (mode === 'morph' && now - phaseStart > HOLD) {
      shapeIdx = (shapeIdx + 1) % shapes.length;
      target = shapes[shapeIdx];
      for (let i = 0; i < N; i++) { from[i][0] = cur[i][0]; from[i][1] = cur[i][1]; from[i][2] = cur[i][2]; }
      morphing = true; morphT0 = now; morphDur = MORPH;
    }
    // smooth pointer
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
  }

  function project(now: number) {
    const t = now / 1000;
    const ry = t * 0.16 + px * 0.5;
    const rx = 0.22 + py * 0.25 + Math.sin(t * 0.5) * 0.04;
    const bob = Math.sin(t * 0.9) * 0.03;
    const cy1 = Math.cos(ry), sy1 = Math.sin(ry), cx1 = Math.cos(rx), sx1 = Math.sin(rx);
    const f = 3.2;
    for (let i = 0; i < N; i++) {
      const p = cur[i];
      let x = p[0] * cy1 + p[2] * sy1;
      let z = -p[0] * sy1 + p[2] * cy1;
      let y = p[1] * cx1 - z * sx1;
      z = p[1] * sx1 + z * cx1;
      y += bob;
      const s = f / (f + z);
      proj[i * 3] = cx + x * s * scale;
      proj[i * 3 + 1] = cy - y * s * scale;
      proj[i * 3 + 2] = z;
    }
  }

  function draw(now: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.clearRect(0, 0, w, h);
    // links (brain only, and only once assembled)
    if (mode === 'brain' && !morphing) {
      ctx!.lineWidth = 0.6;
      for (const [a, b] of links) {
        const za = proj[a * 3 + 2], zb = proj[b * 3 + 2];
        const al = Math.min(0.2, Math.max(0.03, 0.05 + 0.1 * (1 - ((za + zb) / 2 + 1) / 2)));
        ctx!.strokeStyle = opts.accent; ctx!.globalAlpha = al;
        ctx!.beginPath(); ctx!.moveTo(proj[a * 3], proj[a * 3 + 1]); ctx!.lineTo(proj[b * 3], proj[b * 3 + 1]); ctx!.stroke();
      }
    }
    // points, back to front by depth
    order.sort((i, j) => proj[j * 3 + 2] - proj[i * 3 + 2]);
    for (let k = 0; k < N; k++) {
      const i = order[k];
      const z = proj[i * 3 + 2];
      const depth = Math.min(1, Math.max(0, 1 - (z + 1) / 2)); // 0 far, 1 near (clamped: assembly starts outside the unit shell)
      const r = (0.7 + depth * 1.3);
      ctx!.globalAlpha = 0.22 + depth * 0.7;
      ctx!.fillStyle = i % 23 === 0 ? opts.mint : opts.accent;
      ctx!.beginPath(); ctx!.arc(proj[i * 3], proj[i * 3 + 1], r, 0, TAU); ctx!.fill();
    }
    // pulses
    if (mode === 'brain' && !morphing && !reduce) {
      if (pulses.length < 14 && Math.random() < 0.08 && links.length) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        pulses.push({ a, b, t: 0, chain: 2 + Math.floor(Math.random() * 3) });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += 0.03;
        const ax = proj[p.a * 3], ay = proj[p.a * 3 + 1], bx = proj[p.b * 3], by = proj[p.b * 3 + 1];
        const x = ax + (bx - ax) * p.t, y = ay + (by - ay) * p.t;
        const depth = Math.min(1, Math.max(0, 1 - (proj[p.a * 3 + 2] + 1) / 2));
        ctx!.globalAlpha = 0.9 * (0.4 + depth * 0.6) * Math.sin(Math.PI * Math.min(1, p.t));
        ctx!.fillStyle = opts.mint;
        ctx!.beginPath(); ctx!.arc(x, y, 2.2 + depth, 0, TAU); ctx!.fill();
        ctx!.globalAlpha *= 0.35; ctx!.beginPath(); ctx!.arc(x, y, 5 + depth * 2, 0, TAU); ctx!.fill();
        if (p.t >= 1) {
          // continue along a neighbouring link for a short chain
          const next = p.chain > 0 ? links.find(([q]) => q === p.b) : undefined;
          if (next) { p.a = next[0]; p.b = next[1]; p.t = 0; p.chain--; } else pulses.splice(i, 1);
        }
      }
    }
    ctx!.globalAlpha = 1;
  }

  function drawStatic() {
    for (let i = 0; i < N; i++) { cur[i][0] = brain[i][0]; cur[i][1] = brain[i][1]; cur[i][2] = brain[i][2]; }
    morphing = false;
    project(1800); draw(1800);
  }

  let raf = 0, running = false, visible = true, tabVisible = !document.hidden;
  const loop = (now: number) => { if (!running) return; step(now); project(now); draw(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (running || !visible || !tabVisible) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  if (reduce) { drawStatic(); }
  else {
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.02 });
    io.observe(canvas);
    document.addEventListener('visibilitychange', () => { tabVisible = !document.hidden; if (tabVisible) start(); else stop(); });
    start();
  }

  return () => { stop(); ro.disconnect(); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); };
}
