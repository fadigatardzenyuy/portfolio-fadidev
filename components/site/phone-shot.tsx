import Image from 'next/image';

/** A phone-shaped frame around a 390x844 capture of a live site. */
export function PhoneShot({ src, alt = '', sizes, className = '' }: { src: string; alt?: string; sizes: string; className?: string }) {
  return (
    <div data-phone-shot className={`relative rounded-[36px] bg-ink p-[9px] shadow-[0_30px_70px_-28px_rgba(15,26,22,0.55)] ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[28px] bg-white">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span aria-hidden="true" className="absolute left-1/2 top-2 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    </div>
  );
}
