// The scene images (src/art, made by tools/art.ts from art/src/): 400 × 160 pixel art.
// The service worker caches what the page has loaded, and a scene image is loaded only when its
// scene is shown, so the page hands it every image once it is ready: a picture first seen
// offline still shows (the smoke test's offline turn failed on prologue_rhine).
export const ART = import.meta.glob('../art/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export const artUrl = (key?: string) => (key ? ART[`../art/${key}.png`] : undefined);

export function cacheArt() {
  const sw = navigator.serviceWorker;
  if (!sw || location.protocol === 'file:') return;
  sw.ready.then((r) => r.active?.postMessage({ type: 'cache-these', urls: Object.values(ART).map((u) => new URL(u, location.href).href) })).catch(() => {});
}
