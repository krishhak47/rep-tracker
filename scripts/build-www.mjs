// Builds www/ for the native app: the page plus MediaPipe JS, WASM and the pose model,
// bundled so the app works offline and never fetches code at runtime.
import fs from 'node:fs';
import path from 'node:path';
const out = 'www', mp = path.join(out, 'mp');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(mp, 'wasm'), { recursive: true });
fs.copyFileSync('index.html', path.join(out, 'index.html'));
const src = 'node_modules/@mediapipe/tasks-vision';
fs.copyFileSync(path.join(src, 'vision_bundle.mjs'), path.join(mp, 'vision_bundle.mjs'));
for (const f of fs.readdirSync(path.join(src, 'wasm'))) fs.copyFileSync(path.join(src, 'wasm', f), path.join(mp, 'wasm', f));
const MODEL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const cache = 'scripts/pose_landmarker_lite.task';
if (!fs.existsSync(cache)) {
  const r = await fetch(MODEL);
  if (!r.ok) throw new Error('Model download failed: HTTP ' + r.status);
  fs.writeFileSync(cache, Buffer.from(await r.arrayBuffer()));
}
fs.copyFileSync(cache, path.join(mp, 'pose_landmarker_lite.task'));
console.log('www/ ready');
