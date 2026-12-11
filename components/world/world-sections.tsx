import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';
import type { Stop } from '@/lib/world/stops';
import { ContactForm } from '@/components/contact-form';

type Props = {
  stops: Stop[];
  latestPost?: { slug: string; title: string };
};

const card =
  'pointer-events-auto max-w-md rounded-3xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl md:p-8';

export function WorldSections({ stops, latestPost }: Props) {
  return (
    <div className="pointer-events-none relative z-10">
      {stops.map((stop) => {
        if (stop.kind === 'intro') {
          return (
            <section key={stop.id} id="intro" className="flex min-h-[120vh] items-end px-5 pb-6 md:px-10 md:pb-24">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Scroll to cross the bay ↓</p>
            </section>
          );
        }

        if (stop.kind === 'project') {
          const p = PROJECTS.find((x) => x.slug === stop.slug);
          if (!p) return null;
          return (
            <section key={stop.id} id={p.slug} className="flex min-h-[120vh] items-end px-5 pb-6 md:px-10 md:pb-24">
              <article className={card}>
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a5a7fb]">
                  {String(stop.index).padStart(2, '0')} · {p.category} · {p.status}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{p.title}</h2>
                <p className="mt-3 text-white/75">{p.tagline}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                  <Link href={`/projects/${p.slug}`} className="rounded-full bg-white px-5 py-2.5 text-black hover:bg-white/85">
                    View case study
                  </Link>
                  {p.href && (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-2.5 text-white hover:text-[#a5a7fb]">
                      Live site <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            </section>
          );
        }

        return (
          <section key={stop.id} id="contact" className="flex min-h-[120vh] flex-col justify-end gap-10 px-5 pb-16 md:px-10">
            <div className={`${card} max-w-xl`}>
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Let&apos;s build something.</h2>
              <p className="mt-3 text-white/70">
                Open to full-time roles and freelance projects. Tell me what you&apos;re working on, or email{' '}
                <a href="mailto:fadidevstudio@gmail.com" className="text-[#a5a7fb] underline underline-offset-4">fadidevstudio@gmail.com</a>.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
            <footer className="pointer-events-auto flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.2em] text-white/60">
              <Link href="/projects" className="hover:text-white">Projects</Link>
              <Link href="/blog" className="hover:text-white">Blog</Link>
              <Link href="/resume" className="hover:text-white">Resume</Link>
              <a href="https://github.com/fadigatardzenyuy" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
              <a href="https://www.linkedin.com/in/abdul-fadiga-775a5a284/" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
              {latestPost && (
                <Link href={`/blog/${latestPost.slug}`} className="normal-case tracking-normal hover:text-white">
                  Latest: {latestPost.title}
                </Link>
              )}
              <span className="ml-auto normal-case tracking-normal text-white/40">© {new Date().getFullYear()} Abdul Fadiga</span>
            </footer>
          </section>
        );
      })}
    </div>
  );
}
