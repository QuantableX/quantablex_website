/* eslint-disable @next/next/no-img-element -- wordmarks are tight-cropped PNGs sized by height; next/image's width-based variants do not apply */

/**
 * A wordmark image. Wordmarks are cropped tight to the ink, so they are
 * sized by height only: every name reads at the same letter size, whatever
 * its length (QuantSuite docs/DESIGN.md §1.1).
 */
export function Wordmark({
  src,
  name,
  className,
  decorative = false,
}: {
  src: string;
  name: string;
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src={src}
      alt={decorative ? "" : name}
      className={`wordmark block w-auto max-w-none select-none ${className ?? ""}`}
      draggable={false}
      decoding="async"
    />
  );
}

/** Placeholder until the SVG from the owner arrives (cut from the GitHub banner). */
export const brandWordmark = "/brand/quantablex-wordmark.png";
export const brandMark = "/brand/q-mark.png";
