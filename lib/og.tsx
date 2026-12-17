import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { LogoMark } from './brand';
import { BRAND, SITE_HOST, SITE_NAME } from './seo';

export const ogSize = { width: 1200, height: 630 };

/** Inter Tight as TTF (next/og cannot read the site's woff2 files). Pass to ImageResponse as `fonts`. */
export async function ogFonts() {
  const load = (w: number) => readFile(join(process.cwd(), 'app', 'fonts', `inter-tight-${w}.ttf`));
  const [regular, heavy] = await Promise.all([load(500), load(800)]);
  return [
    { name: 'Inter Tight', data: regular, weight: 500 as const, style: 'normal' as const },
    { name: 'Inter Tight', data: heavy, weight: 800 as const, style: 'normal' as const },
  ];
}
export const ogContentType = 'image/png';

/** Reads a file from /public as a data URL, for images inside next/og cards. */
export async function publicDataUrl(path: string): Promise<string> {
  const buf = await readFile(join(process.cwd(), 'public', path));
  const type = path.endsWith('.png') ? 'image/png' : 'image/jpeg';
  return `data:${type};base64,${buf.toString('base64')}`;
}

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Cutout portrait, standing on the bottom edge. */
  photo?: string;
  /** Project screenshot, shown in a browser frame running off the right edge. */
  shot?: string;
};

/** The share card: forest background, lime accents, the "A" mark, then a portrait or a project screenshot. */
export function OgCard({ eyebrow, title, subtitle, photo, shot }: Props) {
  const side = photo || shot;
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', backgroundColor: BRAND.forest, fontFamily: 'Inter Tight', fontWeight: 500, overflow: 'hidden' }}>
      {/* Soft lime glow behind the visual. */}
      <div style={{ position: 'absolute', right: -160, top: -160, width: 760, height: 760, borderRadius: 9999, backgroundImage: 'radial-gradient(circle, rgba(200,241,53,0.28), rgba(200,241,53,0) 65%)', display: 'flex' }} />

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 0 56px 72px', width: side ? 640 : 1056 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <LogoMark size={56} radius={16} invert />
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 800, color: BRAND.paper, letterSpacing: '-0.02em' }}>{SITE_NAME}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {eyebrow && (
            <div style={{ display: 'flex', alignSelf: 'flex-start', fontSize: 22, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: BRAND.forest, backgroundColor: BRAND.lime, padding: '8px 18px', borderRadius: 9999 }}>
              {eyebrow}
            </div>
          )}
          <div style={{ display: 'flex', fontSize: title.length > 40 ? 60 : 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.045em', color: BRAND.paper }}>{title}</div>
          {subtitle && <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.35, color: 'rgba(243,241,234,0.72)' }}>{subtitle}</div>}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, fontWeight: 500, color: 'rgba(243,241,234,0.6)' }}>
          <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 9999, backgroundColor: BRAND.lime }} />
          {SITE_HOST}
        </div>
      </div>

      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" width={600} height={553} style={{ position: 'absolute', right: -20, bottom: 0, objectFit: 'contain' }} />
      )}

      {shot && (
        <div style={{ position: 'absolute', left: 660, top: 118, width: 760, display: 'flex', flexDirection: 'column', borderRadius: 16, overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 30px 80px rgba(0,0,0,0.45)' }}>
          <div style={{ display: 'flex', gap: 8, padding: '12px 16px', backgroundColor: '#f4f3ef' }}>
            <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 9999, backgroundColor: '#ff5f57' }} />
            <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 9999, backgroundColor: '#febc2e' }} />
            <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 9999, backgroundColor: '#28c840' }} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot} alt="" width={760} height={369} style={{ objectFit: 'cover', objectPosition: 'top' }} />
        </div>
      )}
    </div>
  );
}
