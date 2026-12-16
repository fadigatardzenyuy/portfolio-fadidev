import { expect, it } from 'vitest';
import type { Project } from './projects';
import { stackCounts } from './stack';

const p = (stack: string[]) => ({ stack }) as Project;

it('counts projects per technology, most used first, then by name', () => {
  expect(stackCounts([p(['React', 'Next.js']), p(['React']), p(['Astro'])])).toEqual([
    { tech: 'React', count: 2 },
    { tech: 'Astro', count: 1 },
    { tech: 'Next.js', count: 1 },
  ]);
});

it('counts a technology once per project', () => {
  expect(stackCounts([p(['React', 'React'])])).toEqual([{ tech: 'React', count: 1 }]);
});
