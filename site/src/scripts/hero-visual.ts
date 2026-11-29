// Signature hero visual: hybrid of particles and structure. Six objects in turn: the human brain (fsaverage
// cortex mesh with sulcal depth), a DNA double helix, dopamine (RDKit geometry), choline kinase beta (PDB
// 3FEG cartoon from the Cα trace and HELIX/SHEET records), a neural network with signals, and gradient
// descent on a loss surface. Timeline per object: particles gather (1.2 s), structure reveals over them
// (0.6 s), holds (6 s) with the particles hidden, dissolves (0.6 s) while the particles drift to the next
// object. Motion while held: the brain floats and tilts, DNA and dopamine turn about their axes, the
// protein is a 90-frame PyMOL turntable (sprite sheet, lazy loaded), signals cross the network as it
// sways in depth, the descent is traced on a slowly turning surface. Pointer: nudges the rotation.
// Reduced motion: first object, fully formed, static. No captions; the host shows details on demand.

import dopamine from '../data/dopamine.json';
import brainAnchors from '../data/brain-anchors.json';
import proteinAnchors from '../data/protein-anchors.json';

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



export interface Handle { index: () => number; dispose: () => void; onChange: (cb: (i: number) => void) => void; onLoss: (cb: (v: number | null) => void) => void; setProteinSheet: (img: HTMLImageElement | null) => void }
export const SHEET = { frames: 90, cols: 10, cell: 400, degPerFrame: 4 };
export interface Colours { accent: string; mint: string; soft: string; deep: string; sage: string; pale: string; white: string; slate: string; bg: string; ink: string; dark?: boolean }

export function mount(canvas: HTMLCanvasElement, opts: Colours & { hold?: number; brainImage?: HTMLImageElement | null; proteinImage?: HTMLImageElement | null; proteinSheet?: HTMLImageElement | null }): Handle {
  let sheet: HTMLImageElement | null = opts.proteinSheet ?? null;
  const ctx = canvas.getContext('2d');
  const noop: Handle = { index: () => 0, dispose() {}, onChange() {}, onLoss() {}, setProteinSheet() {} };
  if (!ctx) return noop;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const N = 1700; const rand = rng(20261128);
  const shapes: Shape[] = [brainPts(N, rand), dnaPts(N, rand), molPts(N, rand), protPts(N, rand), netPts(N, rand), lossPts(N, rand)].map((p) => finalize(p, rand));
  const FORM = 1200, REVEAL = 600, HOLD = opts.hold ?? 6000, FADE = 600;
  let w = 0, h = 0, cx = 0, cy = 0, scale = 1;
  const resize = () => { const r = canvas.getBoundingClientRect(); w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height)); canvas.width = w * dpr; canvas.height = h * dpr; cx = w / 2; cy = h / 2; scale = Math.min(w, h) * 0.5 * 0.8; };
  resize(); const ro = new ResizeObserver(resize); ro.observe(canvas);

  let idx = 0, phase: 'form' | 'reveal' | 'hold' | 'fade' = 'reveal', phaseT0 = 0, objT0 = 0, structAlpha = reduce ? 1 : 0;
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
    idx = next; phase = 'form'; phaseT0 = now; objT0 = now; listeners.forEach((cb) => cb(idx));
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
    // relaxed, continuous, timed from the moment each object starts so every visit begins from the same angle:
    // DNA turns once in 18 s, dopamine in 14 s, the loss surface drifts 30° over its stay; the network sways in depth
    // angles are zero when the structure is revealed (after the 1.8 s gather and 0.6 s reveal), so each object first shows its designed view
    const t = reduce ? 0 : (now - objT0) / 1000 - (objT0 ? 2.4 : 0.6);
    let ry = 0, rx = 0;
    if (idx === 1) { ry = 0.35 + t * 0.35 + px * 0.3; rx = 0.12 + Math.sin(t * 0.45) * 0.03 + py * 0.15; }
    else if (idx === 2) { ry = 0.3 + t * 0.45 + px * 0.3; rx = 0.2 + Math.sin(t * 0.27 + 0.6) * 0.22 + py * 0.15; }
    else if (idx === 4) { ry = Math.sin(t * 0.3 + 0.8) * 0.32 + px * 0.3; rx = Math.sin(t * 0.21) * 0.12 + py * 0.15; }
    else if (idx === 5) { ry = 0.75 + t * 0.06 + px * 0.3; rx = 0.62 + Math.sin(t * 0.3) * 0.05 + py * 0.12; }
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
  function drawBrain(a: number, now: number) { const img = opts.brainImage; if (!img || !img.complete || !img.naturalWidth) return;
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
    // turntable from the PyMOL frames (90 at 4°), the pointer turns it a little further
    if (!sheet || !sheet.complete || !sheet.naturalWidth) { drawImage(opts.proteinImage, a, now, 2.16); return; }
    const f = floatOf(now); const size = scale * 2.58 * f.breath; const { frames, cols, cell, degPerFrame } = SHEET;
    // 8° per second; each frame holds for the first 60 % of its interval, then crossfades into the next, so ghosting is brief
    const tObj = reduce ? 0 : Math.max(0, (now - objT0) / 1000 - (objT0 ? 2.4 : 0.6)); // from frame 0 (the PyMOL view) at reveal
    const deg = ((tObj * 8 + px * 18) % 360 + 360) % 360, fi = deg / degPerFrame, i0 = Math.floor(fi) % frames, i1 = (i0 + 1) % frames, u = fi - Math.floor(fi), fr = u < 0.6 ? 0 : (u - 0.6) / 0.4;
    const x = cx - size / 2 + f.dx, y = cy - size / 2 + f.dy;
    ctx!.globalAlpha = a; ctx!.drawImage(sheet, (i0 % cols) * cell, Math.floor(i0 / cols) * cell, cell, cell, x, y, size, size);
    ctx!.globalAlpha = a * fr; ctx!.drawImage(sheet, (i1 % cols) * cell, Math.floor(i1 / cols) * cell, cell, cell, x, y, size, size); ctx!.globalAlpha = 1;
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
    const T = 5600, kk = reduce ? PATH.length - 1 : Math.min(PATH.length - 1, Math.floor(((now - phaseT0) % T) / (T - 900) * PATH.length)); const pp = PATH.map((p) => proj(p, v));
    // the trajectory is traced as the optimiser moves, then held briefly before it restarts
    ctx!.strokeStyle = dark ? C.mint : C.deep; ctx!.lineWidth = scale * 0.009; ctx!.lineCap = 'round'; ctx!.lineJoin = 'round'; ctx!.globalAlpha = a * 0.9; ctx!.beginPath(); for (let i = 0; i <= kk; i++) { const p = pp[i]; if (i) ctx!.lineTo(p[0], p[1]); else ctx!.moveTo(p[0], p[1]); } ctx!.stroke(); ctx!.globalAlpha = a;
    ctx!.fillStyle = C.bg; ctx!.strokeStyle = dark ? C.mint : C.deep; ctx!.lineWidth = scale * 0.006; ctx!.beginPath(); ctx!.arc(pp[0][0], pp[0][1], scale * 0.018, 0, TAU); ctx!.fill(); ctx!.stroke();
    const e0 = pp[pp.length - 1]; ctx!.fillStyle = dark ? C.mint : C.deep; ctx!.beginPath(); ctx!.arc(e0[0], e0[1], scale * 0.016, 0, TAU); ctx!.fill();
    const m = pp[kk]; ctx!.fillStyle = C.accent; ctx!.beginPath(); ctx!.arc(m[0], m[1], scale * 0.02, 0, TAU); ctx!.fill(); ctx!.globalAlpha = 1;
    lossListeners.forEach((cb) => cb(lossF(PATH[kk][0] / LS, PATH[kk][2] / LS)));
  }
  function draw(now: number) {
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); ctx!.clearRect(0, 0, w, h);
    const v = view(now);
    if (structAlpha > 0) { const a = structAlpha; if (idx === 0) drawBrain(a, now); else if (idx === 1) drawDNA(v, a); else if (idx === 2) drawMolecule(v, a); else if (idx === 3) drawProtein(v, a, now); else if (idx === 4) drawNetwork(v, a, now); else drawLoss(v, a, now); }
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
  return { index: () => idx, onChange(cb) { listeners.push(cb); }, onLoss(cb) { lossListeners.push(cb); }, setProteinSheet(img) { sheet = img; if (reduce) draw(0); }, dispose() { stop(); ro.disconnect(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); } };
}
