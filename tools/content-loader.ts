// Node-only: reads content/ into a bundle (the shared loader plus this game's starts).
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { loadBase, walkYaml, readYaml, parse, ContentError } from '@tools/content';
import { ConfigSchema, RegistrySchema, SceneSchema, StartSchema, GAME_ID, type ContentBundle, type Start } from '../src/content/schema';
import { NextSchema, type Next } from '@engine/schema';

/** `next: "@career"` in a scene: the route in content/route.yaml. */
export const CAREER_ROUTE = '@career';
import '../src/game/module'; // the rules this content is played by

export { ContentError };
export const CONTENT_DIR = join(import.meta.dirname, '..', 'content');
const REGISTRY = ['flags', 'npcs', 'traits', 'injuries', 'items', 'factions', 'endings', 'lore', 'places'];

export function loadContent(dir = CONTENT_DIR): ContentBundle {
  const { hash, base, rel } = loadBase({ dir, game: GAME_ID, config: ConfigSchema, registry: RegistrySchema, scene: SceneSchema, registryKeys: REGISTRY });
  const starts: Record<string, Start> = {};
  for (const p of walkYaml(join(dir, 'starts'))) {
    hash.update(readFileSync(p));
    const s = parse(StartSchema, readYaml(p), rel(p));
    if (starts[s.id]) throw new ContentError(`${rel(p)}: duplicate start ${s.id}`);
    starts[s.id] = s;
  }
  if (!Object.keys(starts).length) throw new ContentError('content/starts/: no start');
  // The career's route (content/route.yaml) replaces every next: "@career", so it is written once.
  const routeFile = join(dir, 'route.yaml');
  hash.update(readFileSync(routeFile));
  const route = parse(NextSchema, readYaml(routeFile), rel(routeFile)) as Next;
  const walk = (o: unknown): void => {
    if (Array.isArray(o)) { o.forEach(walk); return; }
    if (!o || typeof o !== 'object') return;
    const r = o as Record<string, unknown>;
    for (const k of Object.keys(r)) {
      if (k === 'next' && r[k] === CAREER_ROUTE) r[k] = route;
      else walk(r[k]);
    }
  };
  walk(base.scenes);
  return { hash: hash.digest('hex').slice(0, 12), ...base, starts };
}
