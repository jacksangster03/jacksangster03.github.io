// Publishes the technical toolkit for the GitHub profile README (jacksangster03/jacksangster03), whose
// `node scripts/toolkit.mjs sync` and daily `check` read this file, so the two skill lists cannot drift apart.
import { toolkitExport } from '../data/toolkit';
import glyphs from '../data/glyphs.json';

export const GET = () => new Response(JSON.stringify(toolkitExport(glyphs.icons), null, 1) + '\n', { headers: { 'Content-Type': 'application/json' } });
