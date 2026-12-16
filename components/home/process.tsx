import { PROCESS } from '@/lib/profile';
import { SectionLabel } from '@/components/site/section-label';

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="px-5 pt-28 md:px-10 md:pt-36">
      <SectionLabel>Process</SectionLabel>
      <h2 id="process-heading" className="mt-4 font-display text-[clamp(36px,5vw,72px)] font-semibold leading-none tracking-[-0.045em] text-forest">
        How I work
      </h2>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((s, i) => (
          <li key={s.title} className="flex min-h-[220px] flex-col bg-white p-6">
            <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-auto font-display text-2xl font-semibold tracking-[-0.03em] text-forest">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
