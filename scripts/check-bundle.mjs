// Fails if any main route's HTML eagerly loads a chunk that contains three.js.
// three must only arrive via dynamically imported chunks (the 3D badge).
// Usage: npm run build && npm run check:bundle
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROUTES = { '/': 'index', '/projects': 'projects', '/blog': 'blog', '/resume': 'resume' };
let failed = false;

for (const [route, file] of Object.entries(ROUTES)) {
  const htmlPath = join('.next', 'server', 'app', `${file}.html`);
  if (!existsSync(htmlPath)) {
    console.error(`FAIL: ${route} has no prerendered HTML at ${htmlPath} (run npm run build first)`);
    failed = true;
    continue;
  }
  const html = readFileSync(htmlPath, 'utf8');
  const chunks = [...new Set([...html.matchAll(/\/_next\/(static\/chunks\/[^"']+\.js)/g)].map((m) => m[1]))];
  const offenders = chunks.filter((c) => readFileSync(join('.next', c), 'utf8').includes('WebGLRenderer'));
  if (offenders.length) {
    console.error(`FAIL: ${route} eagerly loads three.js via ${offenders.join(', ')}`);
    failed = true;
  } else {
    console.log(`OK: ${route} ${chunks.length} eager chunks`);
  }
}
process.exit(failed ? 1 : 0);
