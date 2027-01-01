import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { fileURLToPath } from 'node:url';

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// base './' so the build works from any path: Pages (/<repo>/), itch's frame, a zip.
// The build id is NOT set here: tools/stamp.mjs writes it over __BUILD_ID__ in
// dist/ after the build (sw.js and the bundled sw-register), and fails if it
// did not land. One mechanism for every shape.
export default defineConfig({
  base: './',
  plugins: [preact()],
  resolve: { alias: { '@engine': here('./packages/engine/src'), '@tools': here('./packages/tools/src') } },
  // whole careers played screen by screen take 2 to 5 s each since rules 6 (more screens a
  // career). The limit is there to stop a hang, not to measure speed: at 5 s and again at 30 s
  // sound tests of 13 to 16 s failed when the whole check shared four cores (2027-01-01)
  test: { include: ['tests/**/*.test.ts', 'packages/**/tests/*.test.ts'], testTimeout: 120_000 },
} as never);
