// Copies the Lucide line icons the site uses into src/data/glyphs.json (inner SVG markup, 24x24 grid), so no icon
// package is needed at build time. Run after adding or changing a `glyph` in src/data/toolkit.ts:
//   npm view lucide-static version            # use a version at least two weeks old
//   npx --yes lucide-static@<version> ...     # or: npm install --prefix /tmp/lucide lucide-static@<version>
//   node scripts/build-glyphs.mjs /tmp/lucide/node_modules/lucide-static
// Lucide is ISC licensed; the licence is copied to src/data/glyphs.LICENSE.txt.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { toolkit } from '../src/data/toolkit.ts';

const pkg = process.argv[2];
if (!pkg) { console.error('usage: node scripts/build-glyphs.mjs <path to lucide-static>'); process.exit(1); }
const version = JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8')).version;
const extra = ['newspaper']; // Humans of IE feature link
const names = [...new Set([...toolkit.flatMap((g) => g.items.map((x) => x.glyph).filter(Boolean)), ...extra])].sort();
const icons = {};
for (const n of names) {
  const svg = readFileSync(join(pkg, 'icons', `${n}.svg`), 'utf8');
  icons[n] = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '').trim();
}
writeFileSync(new URL('../src/data/glyphs.json', import.meta.url), JSON.stringify({ source: `lucide-static ${version}`, license: 'ISC (src/data/glyphs.LICENSE.txt)', icons }, null, 1) + '\n');
copyFileSync(join(pkg, 'LICENSE'), new URL('../src/data/glyphs.LICENSE.txt', import.meta.url));
console.log(`${names.length} icons from lucide-static ${version}`);
