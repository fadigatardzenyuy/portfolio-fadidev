// Fails if the /world HTML eagerly loads a chunk that contains three.js.
// three must only arrive via the dynamically imported canvas chunk.
// Usage: npm run build && node scripts/check-world-bundle.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const html = readFileSync(join('.next', 'server', 'app', 'world.html'), 'utf8');
const chunks = [...html.matchAll(/\/_next\/(static\/chunks\/[^"']+\.js)/g)].map((m) => m[1]);
const offenders = [...new Set(chunks)].filter((c) => readFileSync(join('.next', c), 'utf8').includes('WebGLRenderer'));

if (offenders.length) {
  console.error(`FAIL: /world eagerly loads three.js via ${offenders.join(', ')}`);
  process.exit(1);
}
console.log(`OK: ${new Set(chunks).size} eager chunks, none contain three.js`);
