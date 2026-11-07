// Rasterizes scripts/og.svg -> public/og.png (social crawlers do not render SVG og:image) and puts
// the portrait inside the ring the SVG draws. sharp needs a Nix-provided runtime, so run it inside
// the dev shell:
//   nix develop --command pnpm run og
import sharp from 'sharp';

// Must match the ring in og.svg (centre 955,300; radius 166) minus its stroke and a small gap.
const PHOTO = { size: 316, left: 955 - 158, top: 300 - 158 };

const circle = Buffer.from(`<svg width="${PHOTO.size}" height="${PHOTO.size}"><circle cx="${PHOTO.size / 2}" cy="${PHOTO.size / 2}" r="${PHOTO.size / 2}"/></svg>`);
const portrait = await sharp('src/assets/profile.jpg')
  .resize(PHOTO.size, PHOTO.size)
  .composite([{ input: circle, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp('scripts/og.svg', { density: 144 })
  .resize(1200, 630)
  .composite([{ input: portrait, left: PHOTO.left, top: PHOTO.top }])
  .png({ compressionLevel: 9 })
  .toFile('public/og.png');
console.log('public/og.png written');
