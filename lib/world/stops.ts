import type { Project } from '@/lib/projects';

export type StopKind = 'intro' | 'project' | 'contact';

export type Stop = {
  id: string;
  kind: StopKind;
  slug?: string;
  index: number;
};

/** Intro, one stop per project (in order), then contact. */
export function buildStops(projects: Pick<Project, 'slug'>[]): Stop[] {
  const middle: Omit<Stop, 'index'>[] = projects.map((p) => ({ id: p.slug, kind: 'project', slug: p.slug }));
  return [{ id: 'intro', kind: 'intro' as const }, ...middle, { id: 'contact', kind: 'contact' as const }].map(
    (stop, index) => ({ ...stop, index }),
  );
}

export function clampProgress(p: number): number {
  if (Number.isNaN(p)) return 0;
  return Math.min(1, Math.max(0, p));
}

export function progressFromScroll(scrollY: number, scrollHeight: number, viewportH: number): number {
  const scrollable = scrollHeight - viewportH;
  if (scrollable <= 0) return 0;
  return clampProgress(scrollY / scrollable);
}

export function activeStopIndex(progress: number, stopCount: number): number {
  if (stopCount <= 1) return 0;
  return Math.round(clampProgress(progress) * (stopCount - 1));
}
