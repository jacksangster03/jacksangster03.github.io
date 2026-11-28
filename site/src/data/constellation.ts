// Deterministic constellation layout, computed at build time.
// Project positions are placed by hand around three domain regions; technology
// nodes start at the centroid of the projects that use them and are relaxed
// away from projects, each other, the preview dock and the frame edges.

import { prominent, type Project } from './projects';

export const VIEW = { w: 760, h: 430 };

const PLACE: Record<string, [number, number]> = {
  repmint: [250, 132],
  argo: [528, 118],
  signal: [356, 252],
  sentinel: [108, 88],
  today: [96, 206],
  seil: [214, 336],
  'memory-lab': [84, 396],
  agentpay: [684, 168],
  tierra: [604, 334],
  insular: [392, 46],
};

export const DOMAIN_LABELS = [
  { key: 'ai', text: 'AI & Software', x: 22, y: 22, anchor: 'start' },
  { key: 'science', text: 'Science & Research', x: 22, y: 292, anchor: 'start' },
  { key: 'finance', text: 'Finance & Decisions', x: 738, y: 22, anchor: 'end' },
] as const;

export interface PNode { slug: string; x: number; y: number; r: number; p: Project }
export interface TNode { key: string; x: number; y: number; projects: string[] }

const radius = (p: Project) => (p.tier === 'showcase' ? 15 : p.tier === 'featured' ? 11 : 8);

export function buildConstellation() {
  const pnodes: PNode[] = prominent.map((p) => {
    const [x, y] = PLACE[p.slug] ?? [VIEW.w / 2, VIEW.h / 2];
    return { slug: p.slug, x, y, r: radius(p), p };
  });

  // Technologies shared by at least two prominent projects.
  const use = new Map<string, string[]>();
  for (const p of prominent) for (const t of p.tech) use.set(t, [...(use.get(t) ?? []), p.slug]);
  const tnodes: TNode[] = [...use.entries()]
    .filter(([, s]) => s.length >= 2)
    .map(([key, slugs]) => {
      const pts = slugs.map((s) => pnodes.find((n) => n.slug === s)!);
      return {
        key,
        projects: slugs,
        x: pts.reduce((a, n) => a + n.x, 0) / pts.length,
        y: pts.reduce((a, n) => a + n.y, 0) / pts.length,
      };
    });

  // Fixed-iteration relaxation (no randomness: same output every build).
  for (let it = 0; it < 220; it++) {
    for (const t of tnodes) {
      let fx = 0, fy = 0;
      for (const n of pnodes) {
        const dx = t.x - n.x, dy = t.y - n.y, d = Math.hypot(dx, dy) || 0.01;
        const min = 74;
        if (d < min) { fx += (dx / d) * (min - d); fy += (dy / d) * (min - d); }
      }
      for (const o of tnodes) {
        if (o === t) continue;
        const dx = t.x - o.x, dy = t.y - o.y, d = Math.hypot(dx, dy) || 0.01;
        const min = 92;
        if (d < min) { fx += (dx / d) * (min - d) * 0.5; fy += (dy / d) * (min - d) * 0.5; }
      }
      // keep clear of project label boxes (labels sit right of the node, or left near the right edge)
      for (const n of pnodes) {
        const w = n.p.title.length * 8.5 + 34;
        const left = n.x > VIEW.w * 0.78;
        const x0 = left ? n.x - w - 10 : n.x - 10, x1 = left ? n.x + 10 : n.x + w;
        const y0 = n.y - 20, y1 = n.y + 20;
        if (t.x > x0 && t.x < x1 && t.y > y0 && t.y < y1) fy += (t.y >= n.y ? y1 - t.y : y0 - t.y) * 1.2;
      }
      t.x += fx * 0.3; t.y += fy * 0.3;
      t.x = Math.min(VIEW.w - 40, Math.max(40, t.x));
      t.y = Math.min(VIEW.h - 24, Math.max(40, t.y));
    }
  }
  tnodes.forEach((t) => { t.x = Math.round(t.x); t.y = Math.round(t.y); });

  const edges = tnodes.flatMap((t) => t.projects.map((slug) => ({ slug, tech: t.key })));
  return { pnodes, tnodes, edges };
}
