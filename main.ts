// THE GREENHOUSE — GREYMAW v7b. The hand-in program for
// best-survival-game-20261130-2200 ("Make the best survival game").
// One job: copy game/ and screenshots/ from beside this file to /output and
// write /output/dossier.json with the kit's buildDossier.
//
// The paths are resolved from THIS file's own location, never from the
// current working directory: the grader runs `node /bot/main.ts` with cwd
// `/`, so a relative 'game' would look for /game and fail. Everything here
// hangs off `here` (import.meta.url). The dossier bytes are written
// directly with writeFileSync — never stringified, never via a temp file.
// writeFileSync's mode is still masked by the umask, so the dossier gets an
// explicit chmodSync 0644 after the write (the grader reads it as another
// user; a 0600 file would fail the run).

import { chmodSync, cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const GAME_DIR = join(here, 'game');
const SHOTS_DIR = join(here, 'screenshots');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
if (!existsSync(GAME_DIR)) throw new Error('missing game/ beside main.ts');
cpSync(GAME_DIR, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(SHOTS_DIR)) cpSync(SHOTS_DIR, join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossierPath = join(out, 'dossier.json');
try {
  writeFileSync(dossierPath, buildDossier(out, CAPS), { mode: 0o644 });
  chmodSync(dossierPath, 0o644);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
