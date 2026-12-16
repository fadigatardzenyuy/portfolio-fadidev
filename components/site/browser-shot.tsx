import Image from 'next/image';

type Props = {
  src: string;
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A desktop screenshot shown at its real shape (the project captures are 1913×930)
 * inside a small browser window, so it's never zoomed or cropped to fill a box.
 */
export function BrowserShot({ src, alt = '', sizes, priority, className = '' }: Props) {
  return (
    <div
      data-browser-shot
      className={`w-full overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_24px_60px_-24px_rgba(15,26,22,0.45)] ${className}`}
    >
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-black/5 bg-[#f4f3ef] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div data-shot-viewport className="relative aspect-[1913/930] w-full">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
