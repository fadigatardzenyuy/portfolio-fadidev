import type { Project } from './projects';

/** How many projects use each technology, most used first, ties by name. */
export function stackCounts(projects: Pick<Project, 'stack'>[]): { tech: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of projects) for (const tech of new Set(p.stack)) counts.set(tech, (counts.get(tech) ?? 0) + 1);
  return [...counts]
    .map(([tech, count]) => ({ tech, count }))
    .sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech));
}
