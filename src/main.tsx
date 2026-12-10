import { render } from 'preact';
import { App } from './ui/App';
import bundle from './content/bundle.json';
import type { ContentBundle } from './content/schema';
import { registerSW } from './ui/sw-register.js';
import { applyLook, watchDevice } from './ui/look.js';
import { cacheArt } from './ui/art';
import './ui/styles.css';

applyLook();
watchDevice();
render(<App content={bundle as unknown as ContentBundle} />, document.getElementById('app')!);
registerSW();
cacheArt();
