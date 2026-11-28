import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Project, Shot } from './projects';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/media/*.png', { eager: true });
const byKey = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  byKey.set(path.split('/').pop()!.replace(/\.png$/, ''), mod.default);
}

/** Image metadata for a shot; themed shots resolve to -light / -dark. */
export function img(key: string, theme?: 'light' | 'dark'): ImageMetadata | undefined {
  return byKey.get(theme ? `${key}-${theme}` : key) ?? byKey.get(key);
}

export const poster = (p: Project): Shot | undefined => p.shots?.[0];

/** Optimised URL set used by client-side swapping (preview dock, sheets, H-C frame). */
export async function posterUrls(p: Project, width = 960) {
  const s = poster(p);
  if (!s) return null;
  const mk = async (m?: ImageMetadata) => (m ? (await getImage({ src: m, width, format: 'webp', quality: 78 })).src : undefined);
  const light = await mk(img(s.key, s.themed ? 'light' : undefined));
  const dark = s.themed ? await mk(img(s.key, 'dark')) : light;
  return { light, dark, alt: s.alt, caption: s.caption };
}
