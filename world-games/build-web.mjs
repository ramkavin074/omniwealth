// Copies the game into www/ for the Android app, with the 3D library bundled so it works offline.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
let html = readFileSync('index.html', 'utf8');
if (!html.includes(CDN)) throw new Error('three.js script tag not found in index.html');
html = html
  .replace(CDN, 'three.min.js')
  .replace('initial-scale=1">', 'initial-scale=1, viewport-fit=cover">')
  .replace('</style>', '  body{padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}\n</style>');
mkdirSync('www', { recursive: true });
writeFileSync('www/index.html', html);
copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
