// Signature hero visual. Canvas 2D, pseudo-3D particle system, no dependencies.
// Five objects share one particle budget and morph into each other:
//   brain (neuroscience), DNA double helix (genetics), dopamine (chemistry, real RDKit
//   geometry), a neural network (machine learning) and a loss surface with gradient descent
//   (optimisation). Each object carries its own structural lines so it reads when stationary.
// Reduced motion: one static frame of the current object, no loop.

import dopamine from '../data/dopamine.json';

type V3 = [number, number, number];
const TAU = Math.PI * 2;
export const SHAPES = [
  { key: 'brain', label: 'Neuroscience', caption: 'The brain' },
  { key: 'dna', label: 'Genetics', caption: 'DNA double helix' },
  { key: 'molecule', label: 'Chemistry', caption: 'Dopamine, C₈H₁₁NO₂' },
  { key: 'network', label: 'Machine learning', caption: 'A neural network' },
  { key: 'surface', label: 'Optimisation', caption: 'Gradient descent on a loss surface' },
] as const;

interface Shape { pts: V3[]; size: Float32Array; tint: Uint8Array; lines: [number, number][]; path?: V3[] }

function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// Spatially coherent ordering so morphs read as deformations, not dust. Lines are remapped.
function finalize(pts: V3[], size: Float32Array, tint: Uint8Array, lines: [number, number][], path?: V3[]): Shape {
  const idx = pts.map((_, i) => i);
  const key = (p: V3) => Math.floor((p[1] + 1.3) * 6) * 100 + ((Math.atan2(p[2], p[0]) + Math.PI) / TAU) * 99;
  idx.sort((a, b) => key(pts[a]) - key(pts[b]));
  const inv = new Int32Array(pts.length); idx.forEach((old, k) => { inv[old] = k; });
  return { pts: idx.map((i) => pts[i]), size: Float32Array.from(idx.map((i) => size[i])), tint: Uint8Array.from(idx.map((i) => tint[i])), lines: lines.map(([a, b]) => [inv[a], inv[b]] as [number, number]), path };
}

function brainShape(n: number, rand: () => number): Shape {
  const pts: V3[] = [];
  const cerebellum = Math.floor(n * 0.12);
  while (pts.length < n - cerebellum) {
    const side = pts.length % 2 === 0 ? 1 : -1;
    const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u);
    let x = r * Math.cos(phi), y = u, z = r * Math.sin(phi);
    const g = Math.sin(9 * phi + 3 * u * Math.PI) * Math.cos(5 * u * Math.PI + 0.6 * phi) + 0.35 * Math.sin(17 * phi + 2 * u);
    if (g < -0.45 && rand() > 0.2) continue; // sulci: sparse
    const w = 1 + 0.05 * g;
    x *= 0.5 * w; y *= 0.64 * w; z *= 0.86 * w;
    if (y < -0.12) y = -0.12 + (y + 0.12) * 0.68;      // flat underside
    if (z < -0.3) y -= (-(z + 0.3)) * 0.22;             // occipital taper
    if (z > 0.45) y += (z - 0.45) * 0.1;                // frontal lift
    if (side * x < 0.08) x = side * (0.08 + Math.abs(x) * 0.3); // medial wall at the fissure
    pts.push([x + side * 0.25, y, z]);
  }
  for (let i = 0; i < cerebellum; i++) {
    const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u), w = 1 + 0.06 * Math.sin(14 * phi);
    pts.push([r * Math.cos(phi) * 0.34 * w, u * 0.19 - 0.42, r * Math.sin(phi) * 0.24 * w - 0.5]);
  }
  const lines: [number, number][] = [];
  for (let s = 0; s < 420; s++) {
    const i = Math.floor((s / 420) * n);
    let best = -1, bd = 1e9;
    for (let j = 0; j < n; j += 2) { if (j === i) continue; const d = (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2 + (pts[i][2] - pts[j][2]) ** 2; if (d < bd) { bd = d; best = j; } }
    if (best >= 0 && bd < 0.02) lines.push([i, best]);
  }
  return finalize(pts, new Float32Array(n).fill(1), new Uint8Array(n), lines);
}

function dnaShape(n: number, rand: () => number): Shape {
  const pts: V3[] = []; const size = new Float32Array(n).fill(1); const tint = new Uint8Array(n); const lines: [number, number][] = [];
  const turns = 2.2, R = 0.36, H = 2.0, perStrand = 420, rungs = 24;
  for (let s = 0; s < 2; s++) for (let i = 0; i < perStrand; i++) {
    const t = i / (perStrand - 1), a = t * turns * TAU + s * Math.PI;
    pts.push([Math.cos(a) * R, (t - 0.5) * H, Math.sin(a) * R]); size[pts.length - 1] = 1.25;
    if (i > 0) lines.push([pts.length - 2, pts.length - 1]);
  }
  const rungIdx: [number, number][] = [];
  for (let k = 0; k < rungs; k++) {
    const t = (k + 0.5) / rungs, a = t * turns * TAU;
    const A: V3 = [Math.cos(a) * R, (t - 0.5) * H, Math.sin(a) * R], B: V3 = [-A[0], A[1], -A[2]];
    const ia = pts.length; pts.push(A); size[ia] = 2; tint[ia] = 1;
    const ib = pts.length; pts.push(B); size[ib] = 2; tint[ib] = 1;
    lines.push([ia, ib]); rungIdx.push([ia, ib]);
    const mid = pts.length; pts.push([0, A[1], 0]); size[mid] = 1.6; tint[mid] = 1;
  }
  while (pts.length < n) {
    const [ia, ib] = rungIdx[pts.length % rungs]; const s = rand();
    const A = pts[ia], B = pts[ib]; pts.push([A[0] + (B[0] - A[0]) * s, A[1], A[2] + (B[2] - A[2]) * s]); size[pts.length - 1] = 0.8;
  }
  return finalize(pts, size, tint, lines);
}

function moleculeShape(n: number, rand: () => number): Shape {
  const pts: V3[] = []; const size = new Float32Array(n).fill(1); const tint = new Uint8Array(n); const lines: [number, number][] = [];
  const atoms = dopamine.atoms as { el: string; p: number[] }[];
  const sc = 1.05;
  const centre: number[] = [];
  for (const a of atoms) {
    const heavy = a.el !== 'H';
    const c = pts.length; centre.push(c);
    pts.push([a.p[0] * sc, a.p[1] * sc, a.p[2] * sc]); size[c] = heavy ? 3.2 : 1.8; tint[c] = a.el === 'O' || a.el === 'N' ? 1 : 0;
    const cloud = heavy ? 54 : 18, rad = heavy ? 0.075 : 0.04;
    for (let k = 0; k < cloud; k++) {
      const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u) * rad * Math.cbrt(rand());
      pts.push([a.p[0] * sc + r * Math.cos(phi), a.p[1] * sc + u * rad * Math.cbrt(rand()), a.p[2] * sc + r * Math.sin(phi)]);
      size[pts.length - 1] = heavy ? 1.1 : 0.8; tint[pts.length - 1] = tint[c];
    }
  }
  const bonds = dopamine.bonds as number[][];
  for (const [i, j] of bonds) lines.push([centre[i], centre[j]]);
  while (pts.length < n) {
    const [i, j] = bonds[pts.length % bonds.length]; const s = 0.15 + rand() * 0.7;
    const A = atoms[i].p, B = atoms[j].p; pts.push([(A[0] + (B[0] - A[0]) * s) * sc, (A[1] + (B[1] - A[1]) * s) * sc, (A[2] + (B[2] - A[2]) * s) * sc]); size[pts.length - 1] = 0.7;
  }
  return finalize(pts, size, tint, lines);
}

function networkShape(n: number, rand: () => number): Shape {
  const pts: V3[] = []; const size = new Float32Array(n).fill(1); const tint = new Uint8Array(n); const lines: [number, number][] = [];
  const layers = [3, 5, 6, 5, 2];
  const nodes: number[][] = [];
  layers.forEach((count, li) => {
    const row: number[] = [];
    for (let k = 0; k < count; k++) {
      const c: V3 = [(li / (layers.length - 1) - 0.5) * 2.1, (k - (count - 1) / 2) * 0.36, Math.sin(li * 1.3 + k) * 0.08];
      row.push(pts.length); pts.push(c); size[pts.length - 1] = 3; tint[pts.length - 1] = li === 0 || li === layers.length - 1 ? 1 : 0;
      for (let m = 0; m < 26; m++) { const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u) * 0.055 * Math.cbrt(rand()); pts.push([c[0] + r * Math.cos(phi), c[1] + u * 0.055 * Math.cbrt(rand()), c[2] + r * Math.sin(phi)]); size[pts.length - 1] = 1; tint[pts.length - 1] = tint[row[k]]; }
    }
    nodes.push(row);
  });
  const edges: [number, number][] = [];
  for (let li = 0; li < layers.length - 1; li++) for (const a of nodes[li]) for (const b of nodes[li + 1]) { edges.push([a, b]); lines.push([a, b]); }
  while (pts.length < n) { const [a, b] = edges[pts.length % edges.length]; const s = rand(); const A = pts[a], B = pts[b]; pts.push([A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s, A[2] + (B[2] - A[2]) * s]); size[pts.length - 1] = 0.6; }
  return finalize(pts, size, tint, lines);
}

function surfaceShape(n: number): Shape {
  const pts: V3[] = []; const size = new Float32Array(n).fill(1); const tint = new Uint8Array(n); const lines: [number, number][] = [];
  const f = (x: number, z: number) => 0.28 * Math.sin(2.2 * x) * Math.cos(2.2 * z) + 0.09 * Math.cos(4.5 * x + 1) + 0.06 * (x * x + z * z) - 0.12;
  const cols = 52, rows = Math.floor(n / cols);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c / (cols - 1) - 0.5) * 2.3, z = (r / (rows - 1) - 0.5) * 2.3;
    pts.push([x, f(x, z), z]);
    const i = pts.length - 1;
    if (c > 0 && r % 3 === 0) lines.push([i - 1, i]);
    if (r > 0 && c % 3 === 0) lines.push([i - cols, i]);
  }
  while (pts.length < n) pts.push([0, f(0, 0), 0]);
  const path: V3[] = []; let x = 0.95, z = -0.9; const h = 1e-3, lr = 0.06;
  for (let k = 0; k < 140; k++) {
    path.push([x, f(x, z) + 0.03, z]);
    const gx = (f(x + h, z) - f(x - h, z)) / (2 * h), gz = (f(x, z + h) - f(x, z - h)) / (2 * h);
    x -= lr * gx; z -= lr * gz;
  }
  return finalize(pts, size, tint, lines, path);
}

export interface Handle { set: (i: number, opts?: { auto?: boolean }) => void; index: () => number; dispose: () => void; onChange: (cb: (i: number) => void) => void }

export function mount(canvas: HTMLCanvasElement, opts: { accent: string; mint: string; deep: string; initial?: number; autoCycle?: boolean; dark?: boolean }): Handle {
  const ctx = canvas.getContext('2d');
  const noop: Handle = { set() {}, index: () => 0, dispose() {}, onChange() {} };
  if (!ctx) return noop;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const N = 2600;
  const rand = rng(20261128);
  const shapes: Shape[] = [brainShape(N, rand), dnaShape(N, rand), moleculeShape(N, rand), networkShape(N, rand), surfaceShape(N)];
  let idx = opts.initial ?? 0;
  let auto = opts.autoCycle ?? true;
  const listeners: ((i: number) => void)[] = [];

  const cur: V3[] = Array.from({ length: N }, () => { const u = rand() * 2 - 1, phi = rand() * TAU, r = Math.sqrt(1 - u * u) * 2.4; return [r * Math.cos(phi), u * 2.4, r * Math.sin(phi)] as V3; });
  const from: V3[] = cur.map((p) => [...p] as V3);
  const curSize = new Float32Array(N).fill(1), fromSize = new Float32Array(N).fill(1);
  let target = shapes[idx];
  const delay = new Float32Array(N).map((_, i) => (((i * 2654435761) >>> 0) % 1000) / 1000);

  let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
  const resize = () => { const r = canvas.getBoundingClientRect(); w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height)); canvas.width = w * dpr; canvas.height = h * dpr; cx = w / 2; cy = h / 2 - h * 0.02; scale = Math.min(w, h) * 0.42; };
  resize();
  const ro = new ResizeObserver(() => { resize(); if (reduce) drawStatic(); });
  ro.observe(canvas);

  let px = 0, py = 0, tx = 0, ty = 0;
  const host = canvas.closest<HTMLElement>('[data-hero]') ?? canvas;
  const onMove = (e: PointerEvent) => { if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; };
  const onLeave = () => { tx = 0; ty = 0; };
  host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);

  const HOLD = 9000, MORPH = 1500, ASSEMBLE = 1500;
  let morphing = true, morphT0 = performance.now(), morphDur = ASSEMBLE, settledAt = 0, lineAlpha = 0;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function goTo(i: number, now: number) {
    idx = (i + shapes.length) % shapes.length; target = shapes[idx];
    for (let k = 0; k < N; k++) { from[k][0] = cur[k][0]; from[k][1] = cur[k][1]; from[k][2] = cur[k][2]; fromSize[k] = curSize[k]; }
    morphing = true; morphT0 = now; morphDur = MORPH;
    listeners.forEach((cb) => cb(idx));
  }

  const proj = new Float32Array(N * 3), lit = new Float32Array(N);
  const order = new Uint16Array(N).map((_, i) => i);

  function step(now: number) {
    if (morphing) {
      const k = Math.min(1, (now - morphT0) / morphDur); let done = true;
      for (let i = 0; i < N; i++) {
        const d = delay[i] * 0.3, e = ease(Math.min(1, Math.max(0, (k - d) / (1 - d))));
        if (e < 1) done = false;
        cur[i][0] = from[i][0] + (target.pts[i][0] - from[i][0]) * e;
        cur[i][1] = from[i][1] + (target.pts[i][1] - from[i][1]) * e;
        cur[i][2] = from[i][2] + (target.pts[i][2] - from[i][2]) * e;
        curSize[i] = fromSize[i] + (target.size[i] - fromSize[i]) * e;
      }
      lineAlpha = Math.max(0, (k - 0.7) / 0.3);
      if (done) { morphing = false; settledAt = now; lineAlpha = 1; }
    } else {
      lineAlpha = 1;
      if (auto && now - settledAt > HOLD) goTo(idx + 1, now);
    }
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
  }

  // View rotation shared by the particle projection and the path marker.
  function view(now: number) {
    const t = now / 1000;
    // The surface turns slowly so the descent path stays readable; the network sways around the
    // front view so its layers never line up edge-on.
    const spin = idx === 4 ? 0.35 : idx === 3 ? 0 : 1;
    const ry = t * 0.14 * spin + (idx === 3 ? Math.sin(t * 0.4) * 0.5 : 0) + px * 0.45 + (idx === 4 ? 0.6 : 0);
    const rx = (idx === 4 ? 0.55 : 0.2) + py * 0.22 + Math.sin(t * 0.45) * 0.05;
    return { cy1: Math.cos(ry), sy1: Math.sin(ry), cx1: Math.cos(rx), sx1: Math.sin(rx), bob: Math.sin(t * 0.9) * 0.03 };
  }
  function projPt(p: V3, v: ReturnType<typeof view>): [number, number, number] {
    const x = p[0] * v.cy1 + p[2] * v.sy1; let z = -p[0] * v.sy1 + p[2] * v.cy1; let y = p[1] * v.cx1 - z * v.sx1; z = p[1] * v.sx1 + z * v.cx1; y += v.bob;
    const s = 3.0 / (3.0 + z); return [cx + x * s * scale, cy - y * s * scale, z];
  }
  function project(now: number) {
    const v = view(now);
    for (let i = 0; i < N; i++) {
      const p = cur[i];
      const x = p[0] * v.cy1 + p[2] * v.sy1;
      let z = -p[0] * v.sy1 + p[2] * v.cy1;
      let y = p[1] * v.cx1 - z * v.sx1;
      z = p[1] * v.sx1 + z * v.cx1;
      y += v.bob;
      const s = 3.0 / (3.0 + z);
      proj[i * 3] = cx + x * s * scale; proj[i * 3 + 1] = cy - y * s * scale; proj[i * 3 + 2] = z;
      const len = Math.hypot(x, y, z) || 1;
      lit[i] = Math.max(0, Math.min(1, 0.55 + 0.45 * ((-x * 0.45 + y * 0.6 + -z * 0.65) / len)));
    }
  }

  const mix = (a: string, b: string, t: number) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(' ')})`;
  };
  const ramp = Array.from({ length: 8 }, (_, k) => mix(opts.deep, opts.accent, k / 7));
  const mintRamp = Array.from({ length: 8 }, (_, k) => mix(opts.accent, opts.mint, k / 7));

  type Pulse = { a: number; b: number; t: number; chain: number };
  const pulses: Pulse[] = [];

  function draw(now: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); ctx!.clearRect(0, 0, w, h);
    const sy = cy + scale * 1.02 + Math.sin(now / 1000 * 0.9) * 2;
    const g = ctx!.createRadialGradient(cx, sy, 0, cx, sy, scale * 0.9);
    g.addColorStop(0, opts.dark ? 'rgba(0,0,0,.35)' : 'rgba(21,45,38,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx!.save(); ctx!.translate(cx, sy); ctx!.scale(1, 0.14); ctx!.translate(-cx, -sy); ctx!.fillStyle = g; ctx!.fillRect(cx - scale, sy - scale, scale * 2, scale * 2); ctx!.restore();

    if (lineAlpha > 0 && target.lines.length) {
      const isBrain = idx === 0, isNet = idx === 3;
      ctx!.lineWidth = isBrain ? 0.6 : idx === 2 ? 2.2 : idx === 4 ? 0.7 : 1.1;
      ctx!.lineCap = 'round';
      for (const [a, b] of target.lines) {
        const za = proj[a * 3 + 2], zb = proj[b * 3 + 2], depth = Math.min(1, Math.max(0, 1 - ((za + zb) / 2 + 1) / 2));
        let al = (isBrain ? 0.1 : idx === 4 ? 0.22 : 0.45) * (0.35 + depth * 0.65) * lineAlpha;
        if (isNet) { const wave = 0.5 + 0.5 * Math.sin(now / 600 - (cur[a][0] + 1) * 2.2); al *= 0.5 + wave; }
        ctx!.globalAlpha = Math.min(1, al); ctx!.strokeStyle = ramp[Math.round(depth * 7)];
        ctx!.beginPath(); ctx!.moveTo(proj[a * 3], proj[a * 3 + 1]); ctx!.lineTo(proj[b * 3], proj[b * 3 + 1]); ctx!.stroke();
      }
    }
    order.sort((i, j) => proj[j * 3 + 2] - proj[i * 3 + 2]);
    for (let k = 0; k < N; k++) {
      const i = order[k], z = proj[i * 3 + 2];
      const depth = Math.min(1, Math.max(0, 1 - (z + 1) / 2));
      const r = Math.max(0.3, (0.55 + depth * 1.15) * curSize[i]);
      ctx!.globalAlpha = 0.25 + depth * 0.7;
      const shade = Math.round(lit[i] * 7);
      ctx!.fillStyle = target.tint[i] && lineAlpha > 0.5 ? mintRamp[shade] : ramp[7 - shade];
      ctx!.beginPath(); ctx!.arc(proj[i * 3], proj[i * 3 + 1], r, 0, TAU); ctx!.fill();
    }
    if (idx === 0 && !morphing && !reduce) {
      const L = target.lines;
      if (pulses.length < 12 && Math.random() < 0.08 && L.length) { const [a, b] = L[Math.floor(Math.random() * L.length)]; pulses.push({ a, b, t: 0, chain: 2 + Math.floor(Math.random() * 3) }); }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += 0.03;
        const x = proj[p.a * 3] + (proj[p.b * 3] - proj[p.a * 3]) * p.t, y = proj[p.a * 3 + 1] + (proj[p.b * 3 + 1] - proj[p.a * 3 + 1]) * p.t;
        const depth = Math.min(1, Math.max(0, 1 - (proj[p.a * 3 + 2] + 1) / 2));
        ctx!.globalAlpha = 0.9 * (0.4 + depth * 0.6) * Math.sin(Math.PI * Math.min(1, p.t)); ctx!.fillStyle = opts.mint;
        ctx!.beginPath(); ctx!.arc(x, y, 2.2 + depth, 0, TAU); ctx!.fill();
        ctx!.globalAlpha *= 0.35; ctx!.beginPath(); ctx!.arc(x, y, 5 + depth * 2, 0, TAU); ctx!.fill();
        if (p.t >= 1) { const next = p.chain > 0 ? L.find(([q]) => q === p.b) : undefined; if (next) { p.a = next[0]; p.b = next[1]; p.t = 0; p.chain--; } else pulses.splice(i, 1); }
      }
    } else pulses.length = 0;
    if (idx === 4 && !morphing && target.path) {
      const P = target.path, T = 6000, k = reduce ? P.length - 1 : Math.floor(((now - settledAt) % T) / T * P.length);
      const v = view(now);
      ctx!.lineWidth = 1.6; ctx!.strokeStyle = opts.mint; ctx!.globalAlpha = 0.9;
      ctx!.beginPath();
      for (let j = 0; j <= k; j++) { const [x, y] = projPt(P[j], v); if (j === 0) ctx!.moveTo(x, y); else ctx!.lineTo(x, y); }
      ctx!.stroke();
      const [mx, my] = projPt(P[k], v);
      ctx!.fillStyle = opts.mint; ctx!.beginPath(); ctx!.arc(mx, my, 4.5, 0, TAU); ctx!.fill();
      ctx!.globalAlpha = 0.3; ctx!.beginPath(); ctx!.arc(mx, my, 10, 0, TAU); ctx!.fill();
    }
    ctx!.globalAlpha = 1;
  }

  function drawStatic() {
    for (let i = 0; i < N; i++) { cur[i][0] = target.pts[i][0]; cur[i][1] = target.pts[i][1]; cur[i][2] = target.pts[i][2]; curSize[i] = target.size[i]; }
    morphing = false; lineAlpha = 1; settledAt = 0;
    project(2000); draw(2000);
  }

  let raf = 0, running = false, visible = true, tabVisible = !document.hidden;
  const loop = (now: number) => { if (!running) return; step(now); project(now); draw(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (running || !visible || !tabVisible) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const onVis = () => { tabVisible = !document.hidden; if (tabVisible) start(); else stop(); };
  let io: IntersectionObserver | undefined;
  if (reduce) drawStatic();
  else { io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.02 }); io.observe(canvas); document.addEventListener('visibilitychange', onVis); start(); }

  return {
    set(i, o) { if (o?.auto === false) auto = false; if (reduce) { idx = (i + shapes.length) % shapes.length; target = shapes[idx]; drawStatic(); listeners.forEach((cb) => cb(idx)); } else goTo(i, performance.now()); },
    index: () => idx,
    onChange(cb) { listeners.push(cb); },
    dispose() { stop(); ro.disconnect(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); },
  };
}
