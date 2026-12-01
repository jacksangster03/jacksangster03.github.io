// Signature hero visual: hybrid of particles and structure. Six objects in turn: the human brain (fsaverage
// cortex mesh with sulcal depth), a DNA double helix, dopamine (RDKit geometry), choline kinase beta (PDB
// 3FEG cartoon rendered by NGL), a neural network with signals, and gradient descent on a loss surface.
// Timeline: each object holds for 6 s, then one continuous 1.8 s transformation carries its particles into
// the next object (see TRANS below); the particles only exist during that transformation. Motion while held: the brain floats and tilts, DNA and dopamine turn about their axes, the
// protein is a WebGL cartoon (NGL, lazy loaded, static PyMOL frame until then), signals cross the
// network as it sways in depth, the descent is traced on a slowly turning surface. Pointer: nudges the
// rotation. The first object is chosen by the host (random per page load); the cycle then runs in order.
// Reduced motion: first object, fully formed, static. No captions; the host shows details on demand.

import dopamine from '../data/dopamine.json';
import brainAnchors from '../data/brain-anchors.json';
import proteinAnchors from '../data/protein-anchors.json';
import type { ProteinLayer } from './protein-gl';

type V3 = [number, number, number];
const TAU = Math.PI * 2;
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const lossF = (x: number, z: number) => 0.28 * Math.sin(2.2 * x) * Math.cos(2.2 * z) + 0.09 * Math.cos(4.5 * x + 1) + 0.06 * (x * x + z * z) - 0.12;

export const SHAPES = [
  { key: 'brain', caption: 'The brain', detail: 'Human cortex, FreeSurfer fsaverage surface, lateral view. Sulci shaded by depth.' },
  { key: 'dna', caption: 'DNA', detail: 'B-form double helix: two antiparallel strands, base pairs as rungs.' },
  { key: 'molecule', caption: 'Dopamine', detail: 'C₈H₁₁NO₂. Catechol ring with an ethylamine side chain; RDKit MMFF geometry.' },
  { key: 'protein', caption: 'Choline kinase β', detail: 'Human CHKB, PDB 3FEG, chain A. Cartoon from the Cα trace: helices, strands, loops. The enzyme from my final-year project.' },
  { key: 'network', caption: 'Neural network', detail: 'Fully connected 3-5-6-5-2 network; signals travel along weighted connections.' },
  { key: 'surface', caption: 'Gradient descent', detail: 'A loss surface and the path of plain gradient descent to a minimum, learning rate 0.06.' },
];

interface Shape { pts: V3[]; size: Float32Array; tint: Uint8Array }
function finalize(pts: V3[], rand: () => number, tintP = 0.015): Shape {
  const n = pts.length, size = new Float32Array(n), tint = new Uint8Array(n);
  for (let i = 0; i < n; i++) { size[i] = 1.2 + rand() * 0.9; tint[i] = rand() < tintP ? 1 : 0; }
  return { pts, size, tint };
}
function brainPts(n: number, rand: () => number): V3[] { const src = brainAnchors.pts as number[][]; const out: V3[] = []; for (let i = 0; i < n; i++) { const p = src[i % src.length]; out.push([p[0] * 0.92, p[1] * 0.92, (rand() - 0.5) * 0.12]); } return out; }
const DNA = { turns: 1.9, R: 0.3, H: 1.55, rungs: 17 };
function dnaPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { const t = rand(), s = i % 2, a = t * DNA.turns * TAU + s * Math.PI, r = rand() < 0.7 ? DNA.R : DNA.R * (1 - 2 * rand()); out.push([Math.cos(a) * r, (t - 0.5) * DNA.H, Math.sin(a) * r]); } return out; }
const MOL = (() => {
  const atoms = dopamine.atoms as { el: string; p: number[] }[], bonds = dopamine.bonds as number[][], ring = [3, 4, 5, 6, 8, 10];
  const rp = ring.map((i) => atoms[i].p); const cen = rp.reduce((a, p) => [a[0] + p[0] / 6, a[1] + p[1] / 6, a[2] + p[2] / 6], [0, 0, 0]);
  const u = [rp[0][0] - cen[0], rp[0][1] - cen[1], rp[0][2] - cen[2]], v = [rp[2][0] - cen[0], rp[2][1] - cen[1], rp[2][2] - cen[2]];
  let nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const ln = Math.hypot(nn[0], nn[1], nn[2]); nn = nn.map((k) => k / ln);
  const rot = (p: number[], ry: number, rx: number): V3 => { const x = p[0] * Math.cos(ry) + p[2] * Math.sin(ry); let z = -p[0] * Math.sin(ry) + p[2] * Math.cos(ry); const y = p[1] * Math.cos(rx) - z * Math.sin(rx); z = p[1] * Math.sin(rx) + z * Math.cos(rx); return [x, y, z]; };
  const ry = Math.atan2(nn[0], nn[2]); const n2 = rot(nn, -ry, 0); const rx = Math.atan2(n2[1], n2[2]);
  const P = atoms.map((a) => { const q = rot(a.p, -ry, -rx); return { el: a.el, p: [q[0] * 0.95, q[1] * 0.95, q[2] * 0.6] as V3 }; });
  return { atoms: P, bonds, ring };
})();
function molPts(n: number, rand: () => number): V3[] { const out: V3[] = []; const A = MOL.atoms, B = MOL.bonds; for (let i = 0; i < n; i++) { if (rand() < 0.45) { const a = A[Math.floor(rand() * A.length)].p, r = 0.05 + rand() * 0.1, t = rand() * TAU, u = rand() * 2 - 1, s = Math.sqrt(1 - u * u); out.push([a[0] + Math.cos(t) * r * s, a[1] + Math.sin(t) * r * s, a[2] + u * r]); } else { const [p, q] = B[Math.floor(rand() * B.length)], t = rand(); const a = A[p].p, b = A[q].p; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } } return out; }
function protPts(n: number, rand: () => number): V3[] { const src = proteinAnchors.pts as number[][]; const out: V3[] = []; for (let i = 0; i < n; i++) { const p = src[i % src.length]; out.push([p[0] * 1.02, p[1] * 1.02, (rand() - 0.5) * 0.12]); } return out; }
const LAYERS = [3, 5, 6, 5, 2];
const NODES: V3[][] = LAYERS.map((c, li) => Array.from({ length: c }, (_, k) => [(li / (LAYERS.length - 1) - 0.5) * 1.75, (k - (c - 1) / 2) * 0.31, (k % 2 ? 0.11 : -0.11) * (1 - Math.abs(li - 2) * 0.18) + Math.sin(li * 1.7 + k) * 0.04] as V3));
const EDGES: [V3, V3, number][] = []; { const r = rng(7); for (let li = 0; li < LAYERS.length - 1; li++) for (const a of NODES[li]) for (const b of NODES[li + 1]) EDGES.push([a, b, r()]); }
function netPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { if (rand() < 0.2) { const row = NODES[Math.floor(rand() * NODES.length)], p = row[Math.floor(rand() * row.length)]; const t = rand() * TAU, r = 0.06 * Math.sqrt(rand()); out.push([p[0] + Math.cos(t) * r, p[1] + Math.sin(t) * r, (rand() - 0.5) * 0.05]); } else { const [a, b] = EDGES[Math.floor(rand() * EDGES.length)], t = rand(); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0]); } } return out; }
const LS = 0.72; // loss surface footprint scale in the unit box
function lossPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { const x = (rand() - 0.5) * 2.3, z = (rand() - 0.5) * 2.3; out.push([x * LS, lossF(x, z), z * LS]); } return out; }
function descent(steps = 140) { let x = 0.95, z = -0.9; const path: V3[] = [], h = 1e-3, lr = 0.06; for (let k = 0; k < steps; k++) { path.push([x * LS, lossF(x, z), z * LS]); const gx = (lossF(x + h, z) - lossF(x - h, z)) / (2 * h), gz = (lossF(x, z + h) - lossF(x, z - h)) / (2 * h); x -= lr * gx; z -= lr * gz; } return path; }
const PATH = descent();



export interface Handle { index: () => number; dispose: () => void; onChange: (cb: (i: number) => void) => void; onLoss: (cb: (v: number | null) => void) => void; setProteinLayer: (l: ProteinLayer | null) => void; retheme: (c: Theme) => void }
export interface Theme extends Colours { brainImage?: HTMLImageElement | null; proteinImage?: HTMLImageElement | null }
export interface Colours { accent: string; mint: string; soft: string; deep: string; sage: string; pale: string; white: string; slate: string; bg: string; ink: string; dark?: boolean }

export function mount(canvas: HTMLCanvasElement, opts: Theme & { hold?: number; start?: number }): Handle {
  let layer = null as ProteinLayer | null; let layerShown = false;
  const C: Theme = { ...opts }; let dark = !!opts.dark;
  const ctx = canvas.getContext('2d');
  const noop: Handle = { index: () => 0, dispose() {}, onChange() {}, onLoss() {}, setProteinLayer() {}, retheme() {} };
  if (!ctx) return noop;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const N = 1700; const rand = rng(20261128);
  const shapes: Shape[] = [brainPts(N, rand), dnaPts(N, rand), molPts(N, rand), protPts(N, rand), netPts(N, rand), lossPts(N, rand)].map((p) => finalize(p, rand));
  const HOLD = opts.hold ?? 6000;
  let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
  const resize = () => { const r = canvas.getBoundingClientRect(); w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height)); canvas.width = w * dpr; canvas.height = h * dpr; cx = w / 2; cy = h / 2; scale = Math.min(w, h) * 0.5 * 0.8; };
  resize(); const ro = new ResizeObserver(resize); ro.observe(canvas);

  // One continuous transformation between objects (TRANS ms): the outgoing structure dissolves (0–35 %) as its
  // particles, already in flight (15–80 %), curve towards the incoming geometry; the incoming structure
  // materialises (55–100 %) while the last particles settle and fade (80–100 %). Each object keeps its own
  // rotation clock, so nothing resets or jumps; the first object starts part-way through, materialising.
  const TRANS = 1800, DISS = 0.35, FLY0 = 0.15, FLY1 = 0.8, IN0 = 0.55, SETTLE = 0.8, JIT = 0.14;
  let idx = Math.min(shapes.length - 1, Math.max(0, Math.floor(opts.start ?? 0))), prev = -1, phase: 'trans' | 'hold' = 'trans', phaseT0 = 0, announced = true;
  const startAt = new Float64Array(shapes.length); // when each object's current showing began (its transition start)
  let outA = 0, inA = reduce ? 1 : 0, u = reduce ? 1 : IN0; // outgoing alpha, incoming alpha, transition progress
  const from: V3[] = shapes[idx].pts.map((p) => [p[0], p[1], p[2]]);
  const jit = new Float32Array(N), bend = new Float32Array(N); { const r = rng(99); for (let i = 0; i < N; i++) { jit[i] = r(); bend[i] = (r() - 0.5) * 0.24; } }
  let useLayer = false; // decided when a protein showing begins, so a late-loading layer never swaps in mid-hold
  const listeners: ((i: number) => void)[] = [], lossListeners: ((v: number | null) => void)[] = [];
  let mx = -1e4, my = -1e4, px = 0, py = 0;
  const host = canvas.parentElement ?? canvas;
  const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; px = (mx / r.width - 0.5) * 2; py = (my / r.height - 0.5) * 2; };
  const onLeave = () => { mx = -1e4; my = -1e4; px = 0; py = 0; };
  host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function startTransition(now: number) {
    prev = idx; idx = (idx + 1) % shapes.length;
    const pp = shapes[prev].pts; for (let i = 0; i < N; i++) { from[i][0] = pp[i][0]; from[i][1] = pp[i][1]; from[i][2] = pp[i][2]; }
    startAt[idx] = now; phase = 'trans'; phaseT0 = now; announced = false;
    if (idx === 3) useLayer = !!(layer && layer.ready);
  }
  function step(now: number) {
    if (reduce) return;
    if (phase === 'trans') {
      u = Math.min(1, (now - phaseT0) / TRANS);
      outA = prev < 0 ? 0 : 1 - smooth(0, DISS, u); inA = smooth(IN0, 1, u);
      if (!announced && u >= IN0) { announced = true; listeners.forEach((cb) => cb(idx)); }
      if (u >= 1) { phase = 'hold'; phaseT0 = now; outA = 0; inA = 1; prev = -1; }
    } else if (now - phaseT0 >= HOLD) startTransition(now);
  }
  // rotation clock of object i: zero at the moment its structure begins to materialise, so each showing opens on the designed view
  const clock = (i: number, now: number) => (reduce ? 0 : (now - startAt[i]) / 1000 - IN0 * TRANS / 1000);
  function view(i: number, now: number) {
    // relaxed, continuous: DNA turns once in 18 s, dopamine in 14 s, the loss surface drifts 30° over its stay; the network sways in depth
    const t = clock(i, now);
    let ry = 0, rx = 0;
    if (i === 1) { ry = 0.35 + t * 0.35 + px * 0.3; rx = 0.12 + Math.sin(t * 0.45) * 0.03 + py * 0.15; }
    else if (i === 2) { ry = 0.3 + t * 0.45 + px * 0.3; rx = 0.2 + Math.sin(t * 0.27 + 0.6) * 0.22 + py * 0.15; }
    else if (i === 4) { ry = Math.sin(t * 0.3 + 0.8) * 0.32 + px * 0.3; rx = Math.sin(t * 0.21) * 0.12 + py * 0.15; }
    else if (i === 5) { ry = 0.75 + t * 0.06 + px * 0.3; rx = 0.62 + Math.sin(t * 0.3) * 0.05 + py * 0.12; }
    return { cy1: Math.cos(ry), sy1: Math.sin(ry), cx1: Math.cos(rx), sx1: Math.sin(rx), bob: Math.sin(t * 0.9) * 0.02, ry, rx };
  }
  type Vw = ReturnType<typeof view>;
  function proj(p: V3 | number[], v: Vw, out?: Float32Array, o = 0): [number, number, number] { const x = p[0] * v.cy1 + p[2] * v.sy1; let z = -p[0] * v.sy1 + p[2] * v.cy1; let y = p[1] * v.cx1 - z * v.sx1; z = p[1] * v.sx1 + z * v.cx1; y += v.bob; const s = 3 / (3 + z); const sx = cx + x * s * scale, sy = cy - y * s * scale; if (out) { out[o] = sx; out[o + 1] = sy; out[o + 2] = z; } return [sx, sy, z]; }
  function rotv(p: V3 | number[], v: Vw): V3 { const x = p[0] * v.cy1 + p[2] * v.sy1; let z = -p[0] * v.sy1 + p[2] * v.cy1; const y = p[1] * v.cx1 - z * v.sx1; z = p[1] * v.sx1 + z * v.cx1; return [x, y, z]; }
  // colour mix on hex strings, returning hex so results can be mixed again
  const hexOf = (c: string) => (c.startsWith('rgb') ? '#' + c.match(/\d+/g)!.slice(0, 3).map((n) => (+n).toString(16).padStart(2, '0')).join('') : c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c);
  const mixc = (a: string, b: string, t: number) => { const A = hexOf(a), B = hexOf(b); const pa = [1, 3, 5].map((i) => parseInt(A.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(B.slice(i, i + 2), 16)); const u = Math.min(1, Math.max(0, t)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const depthOf = (z: number) => Math.min(1, Math.max(0, 1 - (z + 1) / 2));
  let ramp = Array.from({ length: 8 }, (_, k) => mixc(C.deep, C.accent, k / 7));
  const P = new Float32Array(N * 3); const order = new Uint16Array(N).map((_, i) => i);

  const Q = new Float32Array(N * 3);
  function drawParticles(now: number, vIn: Vw, vOut: Vw | null) {
    // only during a transition: each particle leaves the outgoing surface a little after its neighbours, follows a
    // gently curved path (a sideways bend that peaks mid-flight) to its place on the incoming geometry, and fades
    // in with the dissolve and out as the structure takes over. Positions are interpolated in screen space, so
    // both objects keep turning underneath without a jump.
    if (phase !== 'trans') return;
    const pa = (prev < 0 ? 1 : smooth(0, DISS * 0.9, u)) * (1 - smooth(SETTLE, 1, u)); if (pa <= 0.01) return;
    const R = scale * 0.28; const tg = shapes[idx], sz = tg.size, fs = prev < 0 ? sz : shapes[prev].size;
    for (let i = 0; i < N; i++) {
      const s = ease(Math.min(1, Math.max(0, (u - FLY0 - JIT * jit[i]) / (FLY1 - FLY0 - JIT * 0.5))));
      proj(tg.pts[i], vIn, P, i * 3);
      if (vOut) { proj(from[i], vOut, Q, i * 3); const ax = Q[i * 3], ay = Q[i * 3 + 1], bx = P[i * 3], by = P[i * 3 + 1]; const dx = bx - ax, dy = by - ay; const arc = Math.sin(s * Math.PI) * bend[i];
        P[i * 3] = ax + dx * s - dy * arc; P[i * 3 + 1] = ay + dy * s + dx * arc; P[i * 3 + 2] = Q[i * 3 + 2] + (P[i * 3 + 2] - Q[i * 3 + 2]) * s; Q[i * 3] = fs[i] + (sz[i] - fs[i]) * s; } else Q[i * 3] = sz[i];
      const ddx = P[i * 3] - mx, ddy = P[i * 3 + 1] - my, d2 = ddx * ddx + ddy * ddy; if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 14; P[i * 3] += (ddx / d) * f; P[i * 3 + 1] += (ddy / d) * f; }
    }
    order.sort((i, j) => P[j * 3 + 2] - P[i * 3 + 2]);
    for (let k = 0; k < N; k++) { const i = order[k], z = P[i * 3 + 2], depth = depthOf(z); const r = Math.max(0.25, (0.55 + depth * 1.1) * Q[i * 3] * 0.85); ctx!.globalAlpha = (0.3 + depth * 0.65) * pa; ctx!.fillStyle = tg.tint[i] ? (dark ? C.white : C.accent) : ramp[Math.round(depth * 7)]; ctx!.beginPath(); ctx!.arc(P[i * 3], P[i * 3 + 1], r, 0, TAU); ctx!.fill(); }
    ctx!.globalAlpha = 1;
  }
  function floatOf(now: number) {
    // float: slow drift and a breathing scale; parallax: the pointer shifts the image a little against the particles
    const t = reduce ? 0 : now / 1000; const breath = 1 + Math.sin(t * 0.5) * 0.01;
    const dx = Math.sin(t * 0.37) * scale * 0.025 + px * scale * 0.05, dy = (Math.sin(t * 0.9) * 0.02 + Math.cos(t * 0.23) * 0.015) * scale * -1 + py * scale * 0.04;
    return { t, breath, dx, dy };
  }
  function drawImage(img: HTMLImageElement | null | undefined, a: number, now: number, sz: number) { if (!img || !img.complete || !img.naturalWidth) return;
    const f = floatOf(now); const size = scale * sz * f.breath;
    ctx!.globalAlpha = a; ctx!.drawImage(img, cx - size / 2 + f.dx, cy - size / 2 + f.dy, size, size); ctx!.globalAlpha = 1;
  }
  function drawBrain(a: number, now: number) { const img = C.brainImage; if (!img || !img.complete || !img.naturalWidth) return;
    // the render is flat, so it never spins: a slow perspective tilt (yaw and pitch as a card would turn), a hint of roll, and the pointer leads the tilt
    const f = floatOf(now); const size = scale * 1.86 * f.breath;
    const yaw = Math.sin(f.t * 0.31) * 0.12 + px * 0.16, pitch = Math.sin(f.t * 0.19 + 1) * 0.07 + py * 0.1, roll = Math.sin(f.t * 0.13) * 0.018;
    ctx!.save(); ctx!.translate(cx + f.dx, cy + f.dy); ctx!.rotate(roll); ctx!.transform(Math.cos(yaw), Math.sin(yaw) * 0.16, -Math.sin(pitch) * 0.12, Math.cos(pitch), 0, 0);
    ctx!.globalAlpha = a; ctx!.drawImage(img, -size / 2, -size / 2, size, size); ctx!.restore(); ctx!.globalAlpha = 1;
  }
  function drawDNA(v: Vw, a: number) {
    const steps = 150; const strands = [0, 1].map((s) => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, an = t * DNA.turns * TAU + s * Math.PI; return proj([Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, Math.sin(an) * DNA.R], v); }));
    const segs: { z: number; draw: () => void }[] = [];
    strands.forEach((S, si) => { for (let i = 0; i < steps; i++) { const z = (S[i][2] + S[i + 1][2]) / 2, d = depthOf(z); segs.push({ z, draw: () => { ctx!.strokeStyle = si === 0 ? mixc(C.deep, C.accent, d * 0.7) : mixc(C.sage, C.soft, d * 0.5); ctx!.lineWidth = scale * (0.02 + 0.014 * d); ctx!.globalAlpha = a * (0.6 + 0.4 * d); ctx!.beginPath(); ctx!.moveTo(S[i][0], S[i][1]); ctx!.lineTo(S[i + 1][0], S[i + 1][1]); ctx!.stroke(); } }); } });
    for (let k = 0; k < DNA.rungs; k++) { const t = (k + 0.5) / DNA.rungs, an = t * DNA.turns * TAU; const p = proj([Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, Math.sin(an) * DNA.R], v), q = proj([-Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, -Math.sin(an) * DNA.R], v); const z = (p[2] + q[2]) / 2, d = depthOf(z); segs.push({ z: z + 0.01, draw: () => { ctx!.lineWidth = scale * (0.008 + 0.004 * d); ctx!.strokeStyle = mixc(C.sage, C.accent, d * 0.6); ctx!.globalAlpha = a * (0.45 + 0.4 * d); ctx!.beginPath(); ctx!.moveTo(p[0], p[1]); ctx!.lineTo(q[0], q[1]); ctx!.stroke(); } }); }
    segs.sort((p, q) => q.z - p.z); ctx!.lineCap = 'round'; for (const s of segs) s.draw(); ctx!.globalAlpha = 1;
  }
  function drawMolecule(v: Vw, a: number) {
    // ball and stick, no labels, muted element colours, back to front
    const A = MOL.atoms.map((at) => ({ el: at.el, q: proj(at.p, v) })); const items: { z: number; draw: () => void }[] = [];
    const col = (el: string) => el === 'C' ? C.accent : el === 'N' ? (dark ? '#8ea2c9' : '#6478a8') : el === 'O' ? (dark ? '#c99288' : '#b9746a') : dark ? '#587a6c' : '#d5e3da';
    const rad = (el: string) => scale * (el === 'H' ? 0.056 : el === 'C' ? 0.1 : 0.108);
    for (const [i, j] of MOL.bonds) { const p = A[i].q, q = A[j].q, heavy = A[i].el !== 'H' && A[j].el !== 'H'; items.push({ z: (p[2] + q[2]) / 2 + 0.002, draw: () => { ctx!.strokeStyle = mixc(C.deep, C.sage, 0.35); ctx!.lineWidth = scale * (heavy ? 0.026 : 0.016); ctx!.beginPath(); ctx!.moveTo(p[0], p[1]); ctx!.lineTo(q[0], q[1]); ctx!.stroke(); } }); }
    A.forEach((at) => { const r = rad(at.el) * (0.85 + depthOf(at.q[2]) * 0.3), f = col(at.el); items.push({ z: at.q[2], draw: () => { ctx!.fillStyle = f; ctx!.beginPath(); ctx!.arc(at.q[0], at.q[1], r, 0, TAU); ctx!.fill(); ctx!.fillStyle = C.white; ctx!.globalAlpha = a * 0.22; ctx!.beginPath(); ctx!.arc(at.q[0] - r * 0.28, at.q[1] - r * 0.28, r * 0.4, 0, TAU); ctx!.fill(); ctx!.globalAlpha = a; ctx!.strokeStyle = mixc(f, C.deep, 0.35); ctx!.lineWidth = scale * 0.004; ctx!.beginPath(); ctx!.arc(at.q[0], at.q[1], r, 0, TAU); ctx!.stroke(); } }); });
    items.sort((p, q) => q.z - p.z); ctx!.globalAlpha = a; ctx!.lineCap = 'round'; for (const it of items) it.draw(); ctx!.globalAlpha = 1;
  }
  function drawProtein(_v: Vw, a: number, now: number) {
    // WebGL cartoon when the layer is ready: a slow turn (8° per second) from the approved PyMOL view, the pointer adds a little; otherwise the static frame
    if (!useLayer || !layer || !layer.ready) { drawImage(C.proteinImage, a, now, 2.16); return; }
    const tObj = Math.max(0, clock(3, now));
    layer.draw(a, (tObj * 8 + px * 18) * Math.PI / 180, py * 0.12 + (reduce ? 0 : Math.sin(tObj * 0.3) * 0.04)); layerShown = true;
  }
  const SIG = (() => { const r = rng(11); return EDGES.map((e) => ({ e, on: r() < 0.12, off: r() * 3 })).filter((s) => s.on); })();
  function drawNetwork(v: Vw, a: number, now: number) {
    ctx!.lineCap = 'round'; const items: { z: number; draw: () => void }[] = [];
    for (const [p, q, wgt] of EDGES) { const A = proj(p, v), B = proj(q, v); items.push({ z: (A[2] + B[2]) / 2, draw: () => { ctx!.strokeStyle = dark ? mixc(C.soft, C.mint, 0.2 + wgt * 0.5) : mixc(C.sage, C.deep, wgt); ctx!.lineWidth = scale * (dark ? 0.0032 + 0.004 * wgt : 0.0025 + 0.0035 * wgt); ctx!.globalAlpha = a * (dark ? 0.52 + 0.42 * wgt : 0.3 + 0.35 * wgt); ctx!.beginPath(); ctx!.moveTo(A[0], A[1]); ctx!.lineTo(B[0], B[1]); ctx!.stroke(); } }); }
    for (const s of SIG) { const t = reduce ? 0.4 : ((now / 1000 + s.off) % 2.4) / 2.4; const [p, q] = s.e; const A = proj(p, v), B = proj(q, v); items.push({ z: A[2] + (B[2] - A[2]) * t - 0.01, draw: () => { ctx!.globalAlpha = a; ctx!.fillStyle = dark ? C.mint : C.soft; ctx!.beginPath(); ctx!.arc(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, scale * 0.012, 0, TAU); ctx!.fill(); } }); }
    for (const row of NODES) for (const p of row) { const q = proj(p, v), d = depthOf(q[2]); items.push({ z: q[2] - 0.02, draw: () => { ctx!.globalAlpha = a; ctx!.fillStyle = dark ? mixc(C.soft, C.mint, 0.3) : C.accent; ctx!.beginPath(); ctx!.arc(q[0], q[1], scale * 0.022 * (0.86 + 0.28 * d), 0, TAU); ctx!.fill(); } }); }
    items.sort((p, q) => q.z - p.z); for (const it of items) it.draw();
    ctx!.globalAlpha = 1;
  }
  function drawLoss(v: Vw, a: number, now: number) {
    const n = 30; const G: [number, number, number][][] = []; for (let r = 0; r <= n; r++) { G.push([]); for (let k = 0; k <= n; k++) { const x = (k / n - 0.5) * 2.3, z = (r / n - 0.5) * 2.3; G[r].push(proj([x * LS, lossF(x, z), z * LS], v)); } }
    const quads: { z: number; r: number; k: number; h: number }[] = []; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) { const x = ((k + 0.5) / n - 0.5) * 2.3, z = ((r + 0.5) / n - 0.5) * 2.3; quads.push({ z: (G[r][k][2] + G[r + 1][k + 1][2]) / 2, r, k, h: lossF(x, z) }); }
    quads.sort((p, q) => q.z - p.z); ctx!.globalAlpha = a; ctx!.lineWidth = scale * (dark ? 0.0036 : 0.0022); ctx!.strokeStyle = dark ? mixc(C.soft, C.mint, 0.3) : mixc(C.sage, C.deep, 0.4);
    for (const q of quads) { const t = Math.min(1, Math.max(0, (q.h + 0.45) / 0.9)); ctx!.fillStyle = mixc(C.bg, dark ? C.pale : C.mint, 0.3 + t * 0.6); const A = G[q.r][q.k], B = G[q.r][q.k + 1], D = G[q.r + 1][q.k + 1], E = G[q.r + 1][q.k]; ctx!.beginPath(); ctx!.moveTo(A[0], A[1]); ctx!.lineTo(B[0], B[1]); ctx!.lineTo(D[0], D[1]); ctx!.lineTo(E[0], E[1]); ctx!.closePath(); ctx!.fill(); ctx!.globalAlpha = a * (dark ? 1 : 0.5); ctx!.stroke(); ctx!.globalAlpha = a; }
    const T = 5600, tH = Math.max(0, clock(5, now) * 1000), kk = reduce ? PATH.length - 1 : Math.min(PATH.length - 1, Math.floor((tH % T) / (T - 900) * PATH.length)); const pp = PATH.map((p) => proj(p, v));
    // the trajectory is traced as the optimiser moves, then held briefly before it restarts
    ctx!.strokeStyle = dark ? C.mint : C.deep; ctx!.lineWidth = scale * 0.009; ctx!.lineCap = 'round'; ctx!.lineJoin = 'round'; ctx!.globalAlpha = a * 0.9; ctx!.beginPath(); for (let i = 0; i <= kk; i++) { const p = pp[i]; if (i) ctx!.lineTo(p[0], p[1]); else ctx!.moveTo(p[0], p[1]); } ctx!.stroke(); ctx!.globalAlpha = a;
    ctx!.fillStyle = C.bg; ctx!.strokeStyle = dark ? C.mint : C.deep; ctx!.lineWidth = scale * 0.006; ctx!.beginPath(); ctx!.arc(pp[0][0], pp[0][1], scale * 0.018, 0, TAU); ctx!.fill(); ctx!.stroke();
    const e0 = pp[pp.length - 1]; ctx!.fillStyle = dark ? C.mint : C.deep; ctx!.beginPath(); ctx!.arc(e0[0], e0[1], scale * 0.016, 0, TAU); ctx!.fill();
    const m = pp[kk]; ctx!.fillStyle = C.accent; ctx!.beginPath(); ctx!.arc(m[0], m[1], scale * 0.02, 0, TAU); ctx!.fill(); ctx!.globalAlpha = 1;
    if (a > 0.5) lossListeners.forEach((cb) => cb(lossF(PATH[kk][0] / LS, PATH[kk][2] / LS)));
  }
  function drawObject(i: number, v: Vw, a: number, now: number) { if (i === 0) drawBrain(a, now); else if (i === 1) drawDNA(v, a); else if (i === 2) drawMolecule(v, a); else if (i === 3) drawProtein(v, a, now); else if (i === 4) drawNetwork(v, a, now); else drawLoss(v, a, now); }
  function draw(now: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); ctx!.clearRect(0, 0, w, h);
    const vIn = view(idx, now), vOut = prev >= 0 ? view(prev, now) : null;
    let proteinDrawn = false;
    if (vOut && outA > 0) { drawObject(prev, vOut, outA, now); if (prev === 3) proteinDrawn = true; }
    if (inA > 0) { drawObject(idx, vIn, inA, now); if (idx === 3) proteinDrawn = true; }
    if (layerShown && !proteinDrawn) { layer?.hide(); layerShown = false; }
    if (!(idx === 5 && inA > 0.5)) lossListeners.forEach((cb) => cb(null));
    drawParticles(now, vIn, vOut);
  }
  let raf = 0, running = false, visible = true, tabVisible = !document.hidden;
  const loop = (now: number) => { if (!running) return; step(now); draw(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (running || !visible || !tabVisible) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const onVis = () => { tabVisible = !document.hidden; if (tabVisible) start(); else stop(); };
  let io: IntersectionObserver | undefined;
  if (reduce) { useLayer = !!(layer && layer.ready); draw(0); } else { const t = performance.now(); phaseT0 = t - IN0 * TRANS; startAt[idx] = phaseT0; useLayer = !!(layer && layer.ready); io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.02 }); io.observe(canvas); document.addEventListener('visibilitychange', onVis); }
  return { index: () => idx, onChange(cb) { listeners.push(cb); }, onLoss(cb) { lossListeners.push(cb); }, setProteinLayer(l) { layer = l; if (reduce) { useLayer = !!(l && l.ready); draw(0); } },
    retheme(t) { Object.assign(C, t); dark = !!t.dark; ramp = Array.from({ length: 8 }, (_, k) => mixc(C.deep, C.accent, k / 7)); if (reduce) draw(0); },
    dispose() { layer?.hide(); stop(); ro.disconnect(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); } };
}
