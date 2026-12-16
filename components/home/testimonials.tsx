import { TESTIMONIALS } from '@/lib/profile';
import { SectionLabel } from '@/components/site/section-label';

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="px-5 pt-28 md:px-10 md:pt-36">
      <SectionLabel>Kind words</SectionLabel>
      <h2 id="testimonials-heading" data-reveal-words className="mt-4 font-display text-[clamp(36px,5vw,72px)] font-semibold leading-none tracking-[-0.045em] text-forest">
        People I&apos;ve worked with
      </h2>
      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            data-reveal
            className={`flex flex-col justify-between gap-10 rounded-[24px] p-7 ${i === 1 ? 'bg-forest text-paper' : 'border border-hairline bg-white text-ink'}`}
          >
            <blockquote className="text-[17px] leading-relaxed">“{t.comment}”</blockquote>
            <figcaption className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${i === 1 ? 'bg-lime text-forest' : 'bg-forest text-lime'}`}
              >
                {t.initials}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className={`block text-sm ${i === 1 ? 'text-paper/70' : 'text-muted'}`}>{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
