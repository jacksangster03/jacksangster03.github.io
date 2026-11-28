// Signature hero visual: hybrid of particles and structure. Six objects in turn: the human brain (fsaverage
// cortex mesh with sulcal depth), a DNA double helix, dopamine (RDKit geometry), choline kinase beta (PDB
// 3FEG cartoon from the Cα trace and HELIX/SHEET records), a neural network with signals, and gradient
// descent on a loss surface. Timeline per object: particles gather (1.2 s), structure reveals over them
// (0.6 s), holds and rotates (6 s) with the particles kept as fine dots on the surface, dissolves (1.2 s)
// while the particles drift to the next object. Pointer: rotates the object a little, pushes particles.
// Reduced motion: first object, fully formed, static. No captions; the host shows details on demand.

import dopamine from '../data/dopamine.json';
import chkb from '../data/chkb_cartoon.json';
import brain from '../data/brain.json';
import brainMesh from '../data/brain-mesh.json';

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
function brainPts(n: number): V3[] { const src = brain.pts as number[][]; const out: V3[] = []; for (let i = 0; i < n; i++) { const p = src[i % src.length]; out.push([p[0] * 1.02, p[1] * 1.02, p[2] * 1.02]); } return out; }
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
const CA = (chkb.ca as number[][]).map((p) => [p[0] * 1.1, p[1] * 1.1, p[2] * 1.1] as V3), SS = chkb.ss as string, BREAKS = new Set(chkb.breaks as number[]);
function protPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { const k = Math.floor(rand() * (CA.length - 1)), t = rand(); const a = CA[k], b = CA[k + 1]; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } return out; }
const LAYERS = [3, 5, 6, 5, 2];
const NODES: V3[][] = LAYERS.map((c, li) => Array.from({ length: c }, (_, k) => [(li / (LAYERS.length - 1) - 0.5) * 2.0, (k - (c - 1) / 2) * 0.34, 0] as V3));
const EDGES: [V3, V3, number][] = []; { const r = rng(7); for (let li = 0; li < LAYERS.length - 1; li++) for (const a of NODES[li]) for (const b of NODES[li + 1]) EDGES.push([a, b, r()]); }
function netPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { if (rand() < 0.2) { const row = NODES[Math.floor(rand() * NODES.length)], p = row[Math.floor(rand() * row.length)]; const t = rand() * TAU, r = 0.06 * Math.sqrt(rand()); out.push([p[0] + Math.cos(t) * r, p[1] + Math.sin(t) * r, (rand() - 0.5) * 0.05]); } else { const [a, b] = EDGES[Math.floor(rand() * EDGES.length)], t = rand(); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0]); } } return out; }
const LS = 0.72; // loss surface footprint scale in the unit box
function lossPts(n: number, rand: () => number): V3[] { const out: V3[] = []; for (let i = 0; i < n; i++) { const x = (rand() - 0.5) * 2.3, z = (rand() - 0.5) * 2.3; out.push([x * LS, lossF(x, z), z * LS]); } return out; }
function descent(steps = 140) { let x = 0.95, z = -0.9; const path: V3[] = [], h = 1e-3, lr = 0.06; for (let k = 0; k < steps; k++) { path.push([x * LS, lossF(x, z), z * LS]); const gx = (lossF(x + h, z) - lossF(x - h, z)) / (2 * h), gz = (lossF(x, z + h) - lossF(x, z - h)) / (2 * h); x -= lr * gx; z -= lr * gz; } return path; }
const PATH = descent();

const MESH = (() => {
  const V: number[] = [], F: number[] = [], SU: number[] = [];
  for (const hm of brainMesh.hemi as { v: number[][]; f: number[][]; sulc: number[] }[]) {
    const base = V.length / 3; for (const p of hm.v) V.push(p[0], p[1], p[2]);
    const cen = [0, 0, 0]; hm.v.forEach((p) => { cen[0] += p[0] / hm.v.length; cen[1] += p[1] / hm.v.length; cen[2] += p[2] / hm.v.length; });
    let vote = 0;
    for (const [a, b, d] of hm.f) { const A = hm.v[a], B = hm.v[b], D = hm.v[d]; const nx = (B[1] - A[1]) * (D[2] - A[2]) - (B[2] - A[2]) * (D[1] - A[1]), ny = (B[2] - A[2]) * (D[0] - A[0]) - (B[0] - A[0]) * (D[2] - A[2]), nz = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); vote += Math.sign(nx * ((A[0] + B[0] + D[0]) / 3 - cen[0]) + ny * ((A[1] + B[1] + D[1]) / 3 - cen[1]) + nz * ((A[2] + B[2] + D[2]) / 3 - cen[2])); }
    for (const [a, b, d] of hm.f) { if (vote < 0) F.push(base + a, base + d, base + b); else F.push(base + a, base + b, base + d); SU.push((hm.sulc[a] + hm.sulc[b] + hm.sulc[d]) / 3); }
  }
  // fsaverage4 as shipped (10.7k faces): one subdivision level looked smoother but halved the frame rate to 15 fps
  return { V: Float32Array.from(V), F: Uint32Array.from(F), SU: Float32Array.from(SU), nF: F.length / 3, nV: V.length / 3 };
})();
const SMOOTH = (() => {
  const out: ({ p: V3; ss: string; res: number; k: number } | null)[] = [];
  for (let i = 0; i < CA.length - 1; i++) { if (BREAKS.has(i)) { out.push(null); continue; } const p0 = CA[Math.max(0, i - 1)], p1 = CA[i], p2 = CA[i + 1], p3 = CA[Math.min(CA.length - 1, i + 2)]; for (let k = 0; k < 4; k++) { const t = k / 4, t2 = t * t, t3 = t2 * t; const q = [0, 1, 2].map((d) => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)) as V3; out.push({ p: q, ss: SS[i], res: i, k }); } }
  const runs: { ss: string; pts: { p: V3; res: number; k: number }[] }[] = []; let cur: { ss: string; pts: { p: V3; res: number; k: number }[] } | null = null; let prevPt: { p: V3; res: number; k: number } | null = null;
  for (const q of out) { if (!q) { cur = null; prevPt = null; continue; } if (!cur || cur.ss !== q.ss) { cur = { ss: q.ss, pts: prevPt ? [prevPt] : [] }; runs.push(cur); } cur.pts.push(q); prevPt = q; }
  return runs;
})();

export interface Handle { index: () => number; dispose: () => void; onChange: (cb: (i: number) => void) => void; onLoss: (cb: (v: number | null) => void) => void }
export interface Colours { accent: string; mint: string; deep: string; sage: string; pale: string; white: string; slate: string; bg: string; ink: string; dark?: boolean }

export interface BrainGL { render: (o: { ry: number; rx: number; bob?: number; scale: number; alpha?: number; palette?: { deep: string; mid: string; light: string; rim: string }; objScale?: number; dpr?: number }) => void; clear: () => void; dispose: () => void }
export function mount(canvas: HTMLCanvasElement, opts: Colours & { hold?: number; gl?: BrainGL | null; glCanvas?: HTMLCanvasElement | null; brainPalette?: { deep: string; mid: string; light: string; rim: string } }): Handle {
  const ctx = canvas.getContext('2d');
  const noop: Handle = { index: () => 0, dispose() {}, onChange() {}, onLoss() {} };
  if (!ctx) return noop;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const N = 1700; const rand = rng(20261128);
  const shapes: Shape[] = [brainPts(N), dnaPts(N, rand), molPts(N, rand), protPts(N, rand), netPts(N, rand), lossPts(N, rand)].map((p) => finalize(p, rand));
  const FORM = 1200, REVEAL = 600, HOLD = opts.hold ?? 6000, FADE = 600;
  let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
  const resize = () => { const r = canvas.getBoundingClientRect(); w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height)); canvas.width = w * dpr; canvas.height = h * dpr; if (opts.glCanvas) { opts.glCanvas.width = w * dpr; opts.glCanvas.height = h * dpr; } cx = w / 2; cy = h / 2; scale = Math.min(w, h) * 0.5; };
  resize(); const ro = new ResizeObserver(resize); ro.observe(canvas);

  let idx = 0, phase: 'form' | 'reveal' | 'hold' | 'fade' = 'reveal', phaseT0 = 0, structAlpha = reduce ? 1 : 0;
  const cur: V3[] = shapes[0].pts.map((p) => [p[0], p[1], p[2]]), from: V3[] = cur.map((p) => [p[0], p[1], p[2]]);
  const curSize = Float32Array.from(shapes[0].size); const fromSize = Float32Array.from(curSize);
  const scatter: V3[] = cur.map(() => [0, 0, 0]);
  const listeners: ((i: number) => void)[] = [], lossListeners: ((v: number | null) => void)[] = [];
  let mx = -1e4, my = -1e4, px = 0, py = 0;
  const host = canvas.parentElement ?? canvas;
  const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; px = (mx / r.width - 0.5) * 2; py = (my / r.height - 0.5) * 2; };
  const onLeave = () => { mx = -1e4; my = -1e4; px = 0; py = 0; };
  host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function startTransition(now: number) {
    const next = (idx + 1) % shapes.length;
    for (let i = 0; i < N; i++) { from[i][0] = cur[i][0]; from[i][1] = cur[i][1]; from[i][2] = cur[i][2]; fromSize[i] = curSize[i]; const a = shapes[next].pts[i]; const ang = rand() * TAU, u = rand() * 2 - 1, r = 0.1 + rand() * 0.22, s = Math.sqrt(1 - u * u); scatter[i] = [(from[i][0] + a[0]) / 2 + Math.cos(ang) * s * r, (from[i][1] + a[1]) / 2 + u * r, (from[i][2] + a[2]) / 2 + Math.sin(ang) * s * r]; }
    idx = next; phase = 'form'; phaseT0 = now; listeners.forEach((cb) => cb(idx));
  }
  function step(now: number) {
    if (reduce) return;
    const t = now - phaseT0;
    if (phase === 'form') { const u = Math.min(1, t / (FORM + 600)); const e = ease(u); const tg = shapes[idx]; const loose = Math.sin(u * Math.PI); for (let i = 0; i < N; i++) { const a = from[i], b = tg.pts[i], s = scatter[i]; for (let d = 0; d < 3; d++) cur[i][d] = a[d] + (b[d] - a[d]) * e + (s[d] - (a[d] + b[d]) / 2) * loose; curSize[i] = fromSize[i] + (tg.size[i] - fromSize[i]) * e; } if (u >= 1) { phase = 'reveal'; phaseT0 = now; } }
    else if (phase === 'reveal') { structAlpha = Math.min(1, t / REVEAL); if (t >= REVEAL) { phase = 'hold'; phaseT0 = now; } }
    else if (phase === 'hold') { structAlpha = 1; if (t >= HOLD) { phase = 'fade'; phaseT0 = now; } }
    else { structAlpha = Math.max(0, 1 - t / FADE); if (t >= FADE) { structAlpha = 0; startTransition(now); } }
  }
  function view(now: number) {
    const t = now / 1000; const spin = [0.35, 0.8, 0.8, 0.5, 0, 0.25][idx];
    const base = [1.42, 0.35, 0, 0.9, 0, 0.75][idx], bx = [0.08, 0.12, 0, 0.35, 0, 0.62][idx];
    const ry = base + Math.sin(t * 0.25) * 0.35 * spin + (idx === 4 ? Math.sin(t * 0.4) * 0.25 : 0) + px * 0.35;
    const rx = bx + py * 0.18 + Math.sin(t * 0.45) * 0.03;
    return { cy1: Math.cos(ry), sy1: Math.sin(ry), cx1: Math.cos(rx), sx1: Math.sin(rx), bob: Math.sin(t * 0.9) * 0.02, ry, rx };
  }
  type Vw = ReturnType<typeof view>;
  function proj(p: V3 | number[], v: Vw, out?: Float32Array, o = 0): [number, number, number] { const x = p[0] * v.cy1 + p[2] * v.sy1; let z = -p[0] * v.sy1 + p[2] * v.cy1; let y = p[1] * v.cx1 - z * v.sx1; z = p[1] * v.sx1 + z * v.cx1; y += v.bob; const s = 3 / (3 + z); const sx = cx + x * s * scale, sy = cy - y * s * scale; if (out) { out[o] = sx; out[o + 1] = sy; out[o + 2] = z; } return [sx, sy, z]; }
  function rotv(p: V3 | number[], v: Vw): V3 { const x = p[0] * v.cy1 + p[2] * v.sy1; let z = -p[0] * v.sy1 + p[2] * v.cy1; const y = p[1] * v.cx1 - z * v.sx1; z = p[1] * v.sx1 + z * v.cx1; return [x, y, z]; }
  // colour mix on hex strings, returning hex so results can be mixed again
  const hexOf = (c: string) => (c.startsWith('rgb') ? '#' + c.match(/\d+/g)!.slice(0, 3).map((n) => (+n).toString(16).padStart(2, '0')).join('') : c.length === 4 ? '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c);
  const mixc = (a: string, b: string, t: number) => { const A = hexOf(a), B = hexOf(b); const pa = [1, 3, 5].map((i) => parseInt(A.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(B.slice(i, i + 2), 16)); const u = Math.min(1, Math.max(0, t)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const depthOf = (z: number) => Math.min(1, Math.max(0, 1 - (z + 1) / 2));
  const C = opts, dark = !!opts.dark;
  const ramp = Array.from({ length: 8 }, (_, k) => mixc(C.deep, C.accent, k / 7)), mintRamp = Array.from({ length: 8 }, (_, k) => mixc(C.accent, C.mint, k / 7));
  const P = new Float32Array(N * 3); const order = new Uint16Array(N).map((_, i) => i);

  function drawParticles(v: Vw) {
    const R = scale * 0.28, dim = structAlpha; const pa = 1 - dim; if (pa <= 0.01) return;
    for (let i = 0; i < N; i++) { proj(cur[i], v, P, i * 3); const dx = P[i * 3] - mx, dy = P[i * 3 + 1] - my, d2 = dx * dx + dy * dy; if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 14; P[i * 3] += (dx / d) * f; P[i * 3 + 1] += (dy / d) * f; } }
    order.sort((i, j) => P[j * 3 + 2] - P[i * 3 + 2]);
    const tg = shapes[idx];
    for (let k = 0; k < N; k++) { const i = order[k], z = P[i * 3 + 2], depth = depthOf(z); const r = Math.max(0.25, (0.55 + depth * 1.1) * curSize[i] * (1 - 0.3 * dim)); ctx!.globalAlpha = (0.3 + depth * 0.65) * pa; ctx!.fillStyle = tg.tint[i] ? (dark ? C.white : C.accent) : ramp[Math.round(depth * 7)]; ctx!.beginPath(); ctx!.arc(P[i * 3], P[i * 3 + 1], r, 0, TAU); ctx!.fill(); }
    ctx!.globalAlpha = 1;
  }
  const FV = new Float32Array(MESH.nV * 3); const fz = new Float32Array(MESH.nF); const fidx = new Int32Array(MESH.nF); const VN = new Float32Array(MESH.nV * 3); const VL = new Float32Array(MESH.nV);
  function drawBrain(v: Vw, a: number) {
    for (let i = 0; i < MESH.nV; i++) { const q = rotv([MESH.V[i * 3] * 1.02, MESH.V[i * 3 + 1] * 1.02, MESH.V[i * 3 + 2] * 1.02], v); FV[i * 3] = q[0]; FV[i * 3 + 1] = q[1]; FV[i * 3 + 2] = q[2]; }
    let n = 0;
    for (let f = 0; f < MESH.nF; f++) { const a0 = MESH.F[f * 3] * 3, b0 = MESH.F[f * 3 + 1] * 3, d0 = MESH.F[f * 3 + 2] * 3; const nz = (FV[b0] - FV[a0]) * (FV[d0 + 1] - FV[a0 + 1]) - (FV[b0 + 1] - FV[a0 + 1]) * (FV[d0] - FV[a0]); if (nz <= 0) continue; fidx[n] = f; fz[f] = (FV[a0 + 2] + FV[b0 + 2] + FV[d0 + 2]) / 3; n++; }
    const vis = Array.from(fidx.subarray(0, n)).sort((p, q) => fz[q] - fz[p]);
    // smooth shading: per-vertex normals (mean of adjacent face normals), lit once per vertex, averaged per face
    VN.fill(0);
    for (let f = 0; f < MESH.nF; f++) { const a0 = MESH.F[f * 3] * 3, b0 = MESH.F[f * 3 + 1] * 3, d0 = MESH.F[f * 3 + 2] * 3; const ux = FV[b0] - FV[a0], uy = FV[b0 + 1] - FV[a0 + 1], uz = FV[b0 + 2] - FV[a0 + 2], vx = FV[d0] - FV[a0], vy = FV[d0 + 1] - FV[a0 + 1], vz = FV[d0 + 2] - FV[a0 + 2]; const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const i of [a0, b0, d0]) { VN[i] += nx; VN[i + 1] += ny; VN[i + 2] += nz; } }
    for (let i = 0; i < MESH.nV; i++) { let nx = VN[i * 3], ny = VN[i * 3 + 1], nz = VN[i * 3 + 2]; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L; if (nz > 0) { nx = -nx; ny = -ny; nz = -nz; } VL[i] = Math.max(0, Math.min(1, 0.3 + 0.7 * (nx * -0.3 + ny * 0.42 + nz * -0.75))); }
    ctx!.globalAlpha = a; ctx!.lineWidth = 0.6; ctx!.lineJoin = 'round';
    for (const f of vis) {
      const a0 = MESH.F[f * 3] * 3, b0 = MESH.F[f * 3 + 1] * 3, d0 = MESH.F[f * 3 + 2] * 3;
      const lit = (VL[a0 / 3] + VL[b0 / 3] + VL[d0 / 3]) / 3; const sul = Math.max(0, Math.min(1, (MESH.SU[f] + 0.5) / 1.5));
      const base = mixc(dark ? C.sage : C.pale, dark ? C.deep : C.accent, 0.08 + sul * 0.9); const col = mixc(mixc(C.deep, base, 0.3), mixc(base, C.white, dark ? 0.1 : 0.18), lit);
      const s0 = 3 / (3 + FV[a0 + 2]), s1 = 3 / (3 + FV[b0 + 2]), s2 = 3 / (3 + FV[d0 + 2]);
      ctx!.fillStyle = col; ctx!.strokeStyle = col; ctx!.beginPath(); ctx!.moveTo(cx + FV[a0] * s0 * scale, cy - (FV[a0 + 1] + v.bob) * s0 * scale); ctx!.lineTo(cx + FV[b0] * s1 * scale, cy - (FV[b0 + 1] + v.bob) * s1 * scale); ctx!.lineTo(cx + FV[d0] * s2 * scale, cy - (FV[d0 + 1] + v.bob) * s2 * scale); ctx!.closePath(); ctx!.fill(); ctx!.stroke();
    }
    ctx!.globalAlpha = 1;
  }
  function drawDNA(v: Vw, a: number) {
    const steps = 150; const strands = [0, 1].map((s) => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, an = t * DNA.turns * TAU + s * Math.PI; return proj([Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, Math.sin(an) * DNA.R], v); }));
    const segs: { z: number; draw: () => void }[] = [];
    strands.forEach((S, si) => { for (let i = 0; i < steps; i++) { const z = (S[i][2] + S[i + 1][2]) / 2, d = depthOf(z); segs.push({ z, draw: () => { ctx!.strokeStyle = si === 0 ? mixc(C.deep, C.accent, d * 0.8) : mixc(C.sage, C.mint, d * 0.5); ctx!.lineWidth = scale * (0.03 + 0.022 * d); ctx!.beginPath(); ctx!.moveTo(S[i][0], S[i][1]); ctx!.lineTo(S[i + 1][0], S[i + 1][1]); ctx!.stroke(); } }); } });
    for (let k = 0; k < DNA.rungs; k++) { const t = (k + 0.5) / DNA.rungs, an = t * DNA.turns * TAU; const p = proj([Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, Math.sin(an) * DNA.R], v), q = proj([-Math.cos(an) * DNA.R, (t - 0.5) * DNA.H, -Math.sin(an) * DNA.R], v); const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], z = (p[2] + q[2]) / 2, d = depthOf(z); segs.push({ z: z + 0.01, draw: () => { ctx!.lineWidth = scale * (0.017 + 0.01 * d); ctx!.strokeStyle = dark ? C.mint : C.white; ctx!.beginPath(); ctx!.moveTo(p[0], p[1]); ctx!.lineTo(m[0], m[1]); ctx!.stroke(); ctx!.strokeStyle = mixc(C.sage, C.accent, 0.4); ctx!.beginPath(); ctx!.moveTo(m[0], m[1]); ctx!.lineTo(q[0], q[1]); ctx!.stroke(); ctx!.fillStyle = C.ink; ctx!.globalAlpha = a * (0.35 + 0.5 * d); ctx!.beginPath(); ctx!.arc(m[0], m[1], scale * 0.014, 0, TAU); ctx!.fill(); ctx!.globalAlpha = a; } }); }
    segs.sort((p, q) => q.z - p.z); ctx!.globalAlpha = a; ctx!.lineCap = 'round'; for (const s of segs) s.draw(); ctx!.globalAlpha = 1;
  }
  function drawMolecule(v: Vw, a: number) {
    const A = MOL.atoms.map((at) => ({ el: at.el, q: proj(at.p, v) })); const items: { z: number; draw: () => void }[] = [];
    for (const [i, j] of MOL.bonds) { const p = A[i].q, q = A[j].q, heavy = A[i].el !== 'H' && A[j].el !== 'H'; items.push({ z: (p[2] + q[2]) / 2 + 0.001, draw: () => { ctx!.strokeStyle = heavy ? C.deep : mixc(C.accent, C.bg, 0.4); ctx!.lineWidth = scale * (heavy ? 0.045 : 0.022); ctx!.beginPath(); ctx!.moveTo(p[0], p[1]); ctx!.lineTo(q[0], q[1]); ctx!.stroke(); } }); }
    const rc = proj([0, 1, 2].map((k) => MOL.ring.reduce((s, i) => s + MOL.atoms[i].p[k] / 6, 0)) as V3, v); const rr = MOL.ring.reduce((s, i) => s + Math.hypot(A[i].q[0] - rc[0], A[i].q[1] - rc[1]) / 6, 0);
    items.push({ z: rc[2], draw: () => { ctx!.strokeStyle = C.accent; ctx!.lineWidth = scale * 0.024; ctx!.globalAlpha = a * 0.8; ctx!.beginPath(); ctx!.arc(rc[0], rc[1], rr * 0.6, 0, TAU); ctx!.stroke(); ctx!.globalAlpha = a; } });
    A.forEach((at) => { const rad = scale * (at.el === 'H' ? 0.05 : at.el === 'C' ? 0.095 : 0.105); const fill = at.el === 'C' ? C.accent : at.el === 'N' ? (dark ? '#9db7ff' : '#3b5bdb') : at.el === 'O' ? (dark ? '#ff9c8a' : '#d64533') : dark ? C.pale : '#e6eeea'; items.push({ z: at.q[2], draw: () => { ctx!.fillStyle = fill; ctx!.beginPath(); ctx!.arc(at.q[0], at.q[1], rad, 0, TAU); ctx!.fill(); ctx!.strokeStyle = C.bg; ctx!.lineWidth = scale * 0.012; ctx!.stroke(); ctx!.fillStyle = '#ffffff'; ctx!.globalAlpha = a * 0.35; ctx!.beginPath(); ctx!.arc(at.q[0] - rad * 0.3, at.q[1] - rad * 0.3, rad * 0.32, 0, TAU); ctx!.fill(); ctx!.globalAlpha = a; if (at.el !== 'H') { ctx!.fillStyle = at.el === 'C' ? C.bg : '#ffffff'; ctx!.font = `700 ${Math.round(rad * 1.05)}px Manrope, system-ui, sans-serif`; ctx!.textAlign = 'center'; ctx!.textBaseline = 'middle'; ctx!.fillText(at.el, at.q[0], at.q[1] + rad * 0.05); } } }); });
    items.sort((p, q) => q.z - p.z); ctx!.globalAlpha = a; ctx!.lineCap = 'round'; for (const it of items) it.draw(); ctx!.globalAlpha = 1;
  }
  function drawProtein(v: Vw, a: number) {
    const runs = SMOOTH.map((run) => { const pts = run.pts.map((q) => ({ p: proj(q.p, v), res: q.res, k: q.k })); if (run.ss === 'H') for (let i = 0; i < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)].p, p1 = pts[Math.min(pts.length - 1, i + 1)].p; const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, ph = (pts[i].res + pts[i].k / 4) * 1.745, amp = scale * 0.036; pts[i].p = [pts[i].p[0] + (-dy / L) * amp * Math.sin(ph), pts[i].p[1] + (dx / L) * amp * Math.sin(ph), pts[i].p[2]]; } const z = pts.reduce((s, q) => s + q.p[2], 0) / pts.length; return { ss: run.ss, pts, z }; }).sort((p, q) => q.z - p.z);
    ctx!.globalAlpha = a; ctx!.lineCap = 'round'; ctx!.lineJoin = 'round';
    for (const run of runs) {
      if (run.pts.length < 2) continue; const d = depthOf(run.z), k = run.ss;
      const base = k === 'H' ? mixc(mixc(C.deep, C.bg, 0.35), C.accent, 0.1 + d * 0.9) : k === 'E' ? mixc(mixc(C.slate, C.bg, 0.3), C.slate, 0.2 + d * 0.8) : mixc(mixc(C.sage, C.bg, 0.5), C.sage, 0.2 + d * 0.8);
      const wdt = k === 'H' ? scale * (0.032 + 0.024 * d) : k === 'E' ? scale * (0.03 + 0.018 * d) : scale * (0.008 + 0.006 * d);
      const path = () => { ctx!.beginPath(); run.pts.forEach((q, i) => (i ? ctx!.lineTo(q.p[0], q.p[1]) : ctx!.moveTo(q.p[0], q.p[1]))); };
      ctx!.strokeStyle = C.bg; ctx!.lineWidth = wdt + scale * 0.008; ctx!.globalAlpha = a * 0.9; path(); ctx!.stroke(); ctx!.globalAlpha = a;
      ctx!.strokeStyle = base; ctx!.lineWidth = wdt; path(); ctx!.stroke();
      if (k === 'H') { ctx!.strokeStyle = mixc(C.white, C.mint, 0.5); ctx!.lineWidth = wdt * 0.28; ctx!.globalAlpha = a * (0.25 + 0.45 * d); path(); ctx!.stroke(); ctx!.globalAlpha = a; }
      if (k === 'E') { const p0 = run.pts[run.pts.length - 2].p, p1 = run.pts[run.pts.length - 1].p; const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, hw = wdt * 1.15; ctx!.fillStyle = base; ctx!.beginPath(); ctx!.moveTo(p1[0] + ux * wdt * 1.4, p1[1] + uy * wdt * 1.4); ctx!.lineTo(p1[0] - uy * hw - ux * wdt * 0.6, p1[1] + ux * hw - uy * wdt * 0.6); ctx!.lineTo(p1[0] + uy * hw - ux * wdt * 0.6, p1[1] - ux * hw - uy * wdt * 0.6); ctx!.closePath(); ctx!.fill(); }
    }
    ctx!.globalAlpha = 1;
  }
  const SIG = (() => { const r = rng(11); return EDGES.map((e) => ({ e, on: r() < 0.12, off: r() * 3 })).filter((s) => s.on); })();
  function drawNetwork(v: Vw, a: number, now: number) {
    ctx!.globalAlpha = a; ctx!.lineCap = 'round';
    for (const [p, q, wgt] of EDGES) { const A = proj(p, v), B = proj(q, v); ctx!.strokeStyle = mixc(C.sage, C.deep, wgt); ctx!.lineWidth = scale * (0.006 + 0.012 * wgt); ctx!.globalAlpha = a * (0.3 + 0.5 * wgt); ctx!.beginPath(); ctx!.moveTo(A[0], A[1]); ctx!.lineTo(B[0], B[1]); ctx!.stroke(); }
    ctx!.globalAlpha = a;
    for (const s of SIG) { const t = ((now / 1000 + s.off) % 1.8) / 1.8; const [p, q] = s.e; const A = proj(p, v), B = proj(q, v); const x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t; ctx!.fillStyle = C.white; ctx!.beginPath(); ctx!.arc(x, y, scale * 0.02, 0, TAU); ctx!.fill(); ctx!.strokeStyle = C.accent; ctx!.lineWidth = scale * 0.008; ctx!.stroke(); }
    for (const row of NODES) for (const p of row) { const q = proj(p, v); ctx!.fillStyle = dark ? C.pale : C.white; ctx!.strokeStyle = C.deep; ctx!.lineWidth = scale * 0.02; ctx!.beginPath(); ctx!.arc(q[0], q[1], scale * 0.058, 0, TAU); ctx!.fill(); ctx!.stroke(); ctx!.fillStyle = C.accent; ctx!.beginPath(); ctx!.arc(q[0], q[1], scale * 0.024, 0, TAU); ctx!.fill(); }
    ctx!.globalAlpha = 1;
  }
  function drawLoss(v: Vw, a: number, now: number) {
    const n = 22; const G: [number, number, number][][] = []; for (let r = 0; r <= n; r++) { G.push([]); for (let k = 0; k <= n; k++) { const x = (k / n - 0.5) * 2.3, z = (r / n - 0.5) * 2.3; G[r].push(proj([x * LS, lossF(x, z), z * LS], v)); } }
    const quads: { z: number; r: number; k: number; h: number }[] = []; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) { const x = ((k + 0.5) / n - 0.5) * 2.3, z = ((r + 0.5) / n - 0.5) * 2.3; quads.push({ z: (G[r][k][2] + G[r + 1][k + 1][2]) / 2, r, k, h: lossF(x, z) }); }
    quads.sort((p, q) => q.z - p.z); ctx!.globalAlpha = a; ctx!.lineWidth = scale * 0.004;
    for (const q of quads) { const t = Math.min(1, Math.max(0, (q.h + 0.45) / 0.9)); ctx!.fillStyle = mixc(dark ? C.pale : C.white, dark ? C.deep : C.sage, 0.15 + t * 0.7); ctx!.strokeStyle = dark ? C.accent : C.deep; const A = G[q.r][q.k], B = G[q.r][q.k + 1], D = G[q.r + 1][q.k + 1], E = G[q.r + 1][q.k]; ctx!.beginPath(); ctx!.moveTo(A[0], A[1]); ctx!.lineTo(B[0], B[1]); ctx!.lineTo(D[0], D[1]); ctx!.lineTo(E[0], E[1]); ctx!.closePath(); ctx!.fill(); ctx!.globalAlpha = a * 0.55; ctx!.stroke(); ctx!.globalAlpha = a; }
    const T = 5200, kk = reduce ? PATH.length - 1 : Math.floor(((now - phaseT0) % T) / T * PATH.length); const pp = PATH.map((p) => proj(p, v));
    ctx!.strokeStyle = dark ? C.mint : C.ink; ctx!.lineWidth = scale * 0.022; ctx!.lineCap = 'round'; ctx!.lineJoin = 'round'; ctx!.beginPath(); pp.forEach((p, i) => (i ? ctx!.lineTo(p[0], p[1]) : ctx!.moveTo(p[0], p[1]))); ctx!.stroke();
    ctx!.fillStyle = C.bg; ctx!.strokeStyle = C.ink; ctx!.lineWidth = scale * 0.012; ctx!.beginPath(); ctx!.arc(pp[0][0], pp[0][1], scale * 0.035, 0, TAU); ctx!.fill(); ctx!.stroke();
    const e0 = pp[pp.length - 1]; ctx!.strokeStyle = dark ? C.mint : C.deep; ctx!.beginPath(); ctx!.arc(e0[0], e0[1], scale * 0.05, 0, TAU); ctx!.stroke();
    const m = pp[kk]; ctx!.fillStyle = dark ? C.mint : C.deep; ctx!.beginPath(); ctx!.arc(m[0], m[1], scale * 0.03, 0, TAU); ctx!.fill(); ctx!.globalAlpha = a * 0.3; ctx!.beginPath(); ctx!.arc(m[0], m[1], scale * 0.06, 0, TAU); ctx!.fill(); ctx!.globalAlpha = 1;
    lossListeners.forEach((cb) => cb(lossF(PATH[kk][0] / LS, PATH[kk][2] / LS)));
  }
  function draw(now: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); ctx!.clearRect(0, 0, w, h);
    const v = view(now);
    const glb = opts.gl;
    if (glb) { if (idx === 0 && structAlpha > 0) glb.render({ ry: v.ry, rx: v.rx, bob: v.bob, scale, alpha: structAlpha, palette: opts.brainPalette, dpr }); else glb.clear(); }
    if (structAlpha > 0) { const a = structAlpha; if (idx === 0) { if (!glb) drawBrain(v, a); } else if (idx === 1) drawDNA(v, a); else if (idx === 2) drawMolecule(v, a); else if (idx === 3) drawProtein(v, a); else if (idx === 4) drawNetwork(v, a, now); else drawLoss(v, a, now); }
    if (idx !== 5) lossListeners.forEach((cb) => cb(null));
    drawParticles(v);
  }
  let raf = 0, running = false, visible = true, tabVisible = !document.hidden;
  const loop = (now: number) => { if (!running) return; step(now); draw(now); raf = requestAnimationFrame(loop); };
  const start = () => { if (running || !visible || !tabVisible) return; running = true; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const onVis = () => { tabVisible = !document.hidden; if (tabVisible) start(); else stop(); };
  let io: IntersectionObserver | undefined;
  if (reduce) { draw(0); } else { phaseT0 = performance.now(); io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.02 }); io.observe(canvas); document.addEventListener('visibilitychange', onVis); }
  return { index: () => idx, onChange(cb) { listeners.push(cb); }, onLoss(cb) { lossListeners.push(cb); }, dispose() { stop(); ro.disconnect(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); } };
}
