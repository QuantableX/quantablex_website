/**
 * next/image loader for the static export.
 *
 * There is no image server, so `npm run images` pre-generates WebP variants
 * next to each source image: /images/name.png -> /images/name-1280.webp.
 * The widths match `images.deviceSizes` in next.config.ts.
 */
const widths = [640, 960, 1280, 1920, 2560];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/images/")) return src;
  const w = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1];
  return src.replace(/\.(png|jpe?g)$/i, `-${w}.webp`);
}
