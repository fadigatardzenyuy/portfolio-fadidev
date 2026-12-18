import type { Project } from './projects';

/** Core stack first when counts tie, so the short list leads with what Abdul works in most. */
const CORE = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js', 'Express', 'Django REST Framework', 'Supabase'];

/** The `n` most-used technologies, like the reference's short platform list. */
export function topStack(projects: Pick<Project, 'stack'>[], n = 7): { tech: string; count: number }[] {
  const rank = (t: string) => (CORE.includes(t) ? CORE.indexOf(t) : CORE.length);
  return stackCounts(projects)
    .sort((a, b) => b.count - a.count || rank(a.tech) - rank(b.tech) || a.tech.localeCompare(b.tech))
    .slice(0, n);
}

/** How many projects use each technology, most used first, ties by name. */
export function stackCounts(projects: Pick<Project, 'stack'>[]): { tech: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of projects) for (const tech of new Set(p.stack)) counts.set(tech, (counts.get(tech) ?? 0) + 1);
  return [...counts]
    .map(([tech, count]) => ({ tech, count }))
    .sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech));
}

/** The `n` most-used technologies with the projects that use each, for the Services page stack list. */
export function stackUsage(projects: Pick<Project, 'stack' | 'title'>[], n = 8): { tech: string; count: number; usedIn: string[] }[] {
  return topStack(projects, n).map(({ tech, count }) => ({ tech, count, usedIn: projects.filter((p) => p.stack.includes(tech)).map((p) => p.title) }));
}

/** "A", "A and B", "A, B and C". */
export const listJoin = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
