// WebGL cartoon of human choline kinase beta (PDB 3FEG, chain A) rendered by NGL from the real
// backbone coordinates, in a layer beneath the particle canvas. Loaded lazily; the hero engine drives
// it per frame (opacity, turntable angle, a little tilt) and falls back to the static PyMOL frame when
// WebGL or the module is unavailable. Palette: muted sage by secondary structure, fog in the page colour.

export interface ProteinLayer { ready: boolean; draw(alpha: number, angle: number, tilt: number): void; hide(): void; retheme(dark: boolean, bg: string): void; dispose(): void }
const PAL = { light: { h: '#4f8f73', s: '#85a399', l: '#a8c7b5' }, dark: { h: '#73b394', s: '#9ebdb3', l: '#668c7d' } };

function webglOk() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }

export async function createProteinLayer(el: HTMLElement, dark: boolean, bg: string, url: string): Promise<ProteinLayer | null> {
  if (!webglOk()) return null;
  const NGL = await import('ngl');
  const stage = new NGL.Stage(el, { backgroundColor: bg, quality: 'high', sampleLevel: 0, ambientIntensity: 0.55, lightIntensity: 0.9, cameraFov: 22, impostor: true, tooltip: false });
  el.querySelector('canvas')?.style.setProperty('background', 'transparent', 'important');
  const scheme = (d: boolean) => { const p = d ? PAL.dark : PAL.light; return NGL.ColormakerRegistry.addSelectionScheme([[p.h, 'helix'], [p.s, 'sheet'], [p.l, '*']] as unknown as Parameters<typeof NGL.ColormakerRegistry.addSelectionScheme>[0], 'ss'); };
  const comp = await stage.loadFile(url) as any;
  const rep = comp.addRepresentation('cartoon', { color: scheme(dark), aspectRatio: 5, radiusScale: 0.9, smoothSheet: true, subdiv: 12, radialSegments: 20, arrows: true, capped: true });
  comp.autoView(0); await new Promise((r) => setTimeout(r, 60));
  stage.viewerControls.zoom(-0.12);
  let shown = false; const layer: ProteinLayer = {
    ready: true,
    draw(alpha, angle, tilt) {
      // absolute orientation each frame: a turn about the vertical axis, then a small tilt about the horizontal one
      const sy = Math.sin(angle / 2), cy = Math.cos(angle / 2), sx = Math.sin(tilt / 2), cx = Math.cos(tilt / 2);
      // q = qy * qx, components (x, y, z, w)
      stage.viewerControls.rotate([cy * sx, sy * cx, -sy * sx, cy * cx]);
      el.style.opacity = String(alpha); if (!shown) { el.style.visibility = 'visible'; shown = true; }
    },
    hide() { if (shown) { el.style.visibility = 'hidden'; el.style.opacity = '0'; shown = false; } },
    retheme(d, b) { rep.setColor(scheme(d)); stage.setParameters({ backgroundColor: b }); el.querySelector('canvas')?.style.setProperty('background', 'transparent', 'important'); },
    dispose() { stage.dispose(); },
  };
  return layer;
}
