// Writes the technical toolkit JSON (the same document the site publishes at /toolkit.json) to a file, for
// syncing the GitHub profile README before the site is deployed.
// Usage: node scripts/export-toolkit.mjs <output.json>   (Node 22.18+ strips the TypeScript types natively)
import { writeFileSync } from 'node:fs';
import { toolkitExport } from '../src/data/toolkit.ts';

const out = process.argv[2];
if (!out) { console.error('usage: node scripts/export-toolkit.mjs <output.json>'); process.exit(1); }
const doc = toolkitExport();
writeFileSync(out, JSON.stringify(doc, null, 1) + '\n');
console.log(`${doc.count} tools in ${doc.groups.length} groups -> ${out}`);
