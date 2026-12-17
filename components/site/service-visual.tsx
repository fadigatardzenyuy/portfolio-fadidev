import Image from 'next/image';

import { BrowserShot } from './browser-shot';

type Props = {
  image: string;
  /** Set for real photos: they fill the space instead of sitting in a browser frame. */
  photo?: { alt: string; position?: string };
  sizes: string;
  /** Size of the photo box; screenshots size themselves from their own aspect ratio. */
  photoClassName?: string;
};

/** A service's picture: project screenshots in a browser frame, photos full-bleed with rounded corners. */
export function ServiceVisual({ image, photo, sizes, photoClassName = 'h-full w-full' }: Props) {
  if (!photo) return <BrowserShot src={image} sizes={sizes} />;
  return (
    <div data-service-photo className={`relative overflow-hidden rounded-[16px] shadow-[0_24px_60px_-24px_rgba(15,26,22,0.45)] ${photoClassName}`}>
      <Image src={image} alt={photo.alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: photo.position ?? 'center' }} />
    </div>
  );
}
