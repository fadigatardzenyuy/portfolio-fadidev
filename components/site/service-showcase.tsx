import { BrowserShot } from '@/components/site/browser-shot';
import { PhoneShot } from '@/components/site/phone-shot';
import Image from 'next/image';
import type { Project } from '@/lib/projects';

type Props = {
  label: string;
  bg: string;
  project?: Project;
  /** Used when there is no project: a real photo filling the panel. */
  photo?: { src: string; alt: string; position?: string };
};

/**
 * A service shown on a real project, like the reference: a coloured panel with the site on desktop
 * running off the right edge and the phone view in front, labelled with the project. Without a
 * project, the panel holds a photo.
 */
export function ServiceShowcase({ label, bg, project, photo }: Props) {
  return (
    <div data-service-showcase className={`relative aspect-square overflow-hidden rounded-[24px] lg:aspect-[4/5] ${bg}`}>
      {project ? (
        <>
          <div className="absolute left-[30%] top-1/2 w-[92%] -translate-y-1/2">
            <BrowserShot src={project.screenshots?.[1] ?? project.coverImage} sizes="(min-width: 1024px) 45vw, 90vw" />
          </div>
          {project.phoneImage && (
            <PhoneShot src={project.phoneImage} alt="" sizes="(min-width: 1024px) 16vw, 36vw" className="absolute left-[7%] top-1/2 w-[38%] -translate-y-1/2" />
          )}
        </>
      ) : (
        photo && (
          <div data-service-photo className="absolute inset-0">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: photo.position ?? 'center' }} />
          </div>
        )
      )}
      <span className="absolute bottom-5 right-5 rounded-full bg-white/95 px-3 py-1.5 font-mono text-[12px] text-ink shadow-sm">{label}</span>
    </div>
  );
}
