import Image from 'next/image';

type Props = { src: string; alt?: string; sizes: string; priority?: boolean; className?: string };

/**
 * A laptop drawn in CSS (dark lid with a camera, aluminium base with a thumb notch) showing a
 * 16:10 capture of a live site, like the laptop mock-ups on the reference. Every size is a
 * percentage of the width, so it stays in proportion from phone thumbnails to full-width heroes.
 */
export function LaptopShot({ src, alt = '', sizes, priority, className = '' }: Props) {
  return (
    <div data-laptop-shot className={`relative w-full ${className}`}>
      {/* Lid */}
      <div className="relative mx-[7%] rounded-t-[2.2%_3.5%] bg-[#0d0f0f] px-[1.7%] pb-[2.4%] pt-[1.7%] shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
        <span aria-hidden="true" className="absolute left-1/2 top-[0.6%] h-[0.9%] w-[0.9%] min-h-[3px] min-w-[3px] -translate-x-1/2 rounded-full bg-[#2a2e2e]" />
        <div data-laptop-screen className="relative aspect-[16/10] overflow-hidden rounded-[0.5%] bg-white">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        </div>
      </div>
      {/* Base */}
      <div
        data-laptop-base
        aria-hidden="true"
        className="relative h-0 rounded-b-[40%_100%] bg-gradient-to-b from-[#e4e5e8] via-[#c9cbd0] to-[#9a9ca2] pb-[2.4%] shadow-[0_18px_30px_-14px_rgba(15,26,22,0.55)]"
      >
        <span className="absolute left-1/2 top-0 h-[38%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-gradient-to-b from-[#a6a8ad] to-[#c4c6cb]" />
      </div>
    </div>
  );
}
