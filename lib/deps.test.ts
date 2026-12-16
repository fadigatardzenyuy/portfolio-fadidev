import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('ships no three.js or React Three packages', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const names = [...Object.keys(pkg.dependencies ?? {}), ...Object.keys(pkg.devDependencies ?? {})];
  expect(names.filter((n) => /^(three|@react-three\/|@types\/three)/.test(n))).toEqual([]);
});
