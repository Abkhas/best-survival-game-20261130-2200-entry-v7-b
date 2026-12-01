// THE GREENHOUSE — GREYMAW v7b. Screenshot capture: renders each shot of the game
// in a headless browser (file://, ?shot= frozen) and writes JPEGs into screenshots/.
// Run: node capture.mjs  (from the repo root)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SHELL = '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell';
const shots = [
  ['cover', '01-cover.jpg'],
  ['night', '02-night.jpg'],
  ['ledger', '03-ledger.jpg'],
  ['dawn', '04-dawn.jpg'],
];
mkdirSync(join(here, 'screenshots'), { recursive: true });
for (const [shot, name] of shots) {
  const png = join('/tmp', `v7b-${shot}.png`);
  const jpg = join(here, 'screenshots', name);
  execFileSync(SHELL, ['--headless', '--disable-gpu', '--no-sandbox',
    `--screenshot=${png}`, '--window-size=1280,800', '--hide-scrollbars',
    `file://${join(here, 'game', 'index.html')}?shot=${shot}`],
    { stdio: 'pipe', timeout: 60000 });
  // PNG -> JPEG quality 85 (keeps every shot under the 256 KiB cap)
  execFileSync('python3', ['-c',
    'import sys; from PIL import Image; ' +
    `im = Image.open(${JSON.stringify(png)}).convert("RGB"); ` +
    `im.save(${JSON.stringify(jpg)}, "JPEG", quality=85)`],
    { stdio: 'pipe', timeout: 60000 });
  const st = statSync(jpg);
  const sha = createHash('sha256').update(await import('node:fs').then((fs) => fs.readFileSync(jpg))).digest('hex');
  console.log(`${name} ${st.size} B sha256 ${sha.slice(0, 12)}…`);
  if (!existsSync(jpg) || st.size > 262144) throw new Error(`${name} missing or over 256 KiB`);
}
console.log('capture done: 4 shots, all 1280x800 JPEG');
