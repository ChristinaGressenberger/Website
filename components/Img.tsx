import type { Img as ImgT } from "@/lib/types";
import { asset } from "@/lib/util";

/** Default: full width on phones, about half of the 940px content column otherwise. */
const DEFAULT_SIZES = "(max-width: 760px) 100vw, 470px";
/** Larger renditions than this are never requested (the originals can be several MB). */
const MAX_WIDTH = 1920;

const srcSet = (v: { src: string; width: number }[]) => v.map((x) => `${x.src} ${x.width}w`).join(", ");

/**
 * Renders a Crystallize image from the media CDN renditions (webp with jpeg fallback, several widths,
 * picked by the browser via srcset/sizes). Images without renditions (local seed assets) render as a plain <img>.
 */
export default function Img({
  img,
  sizes = DEFAULT_SIZES,
  priority = false,
}: {
  img: ImgT;
  sizes?: string;
  /** Above-the-fold images load eagerly; everything else is lazy. */
  priority?: boolean;
}) {
  const variants = (img.variants ?? [])
    .filter((v) => v.width <= MAX_WIDTH)
    .sort((a, b) => a.width - b.width);
  const webp = variants.filter((v) => v.src.endsWith(".webp"));
  const jpeg = variants.filter((v) => /\.jpe?g$/.test(v.src));
  const style = img.width && img.height ? { aspectRatio: `${img.width} / ${img.height}` } : undefined;
  const common = {
    alt: img.alt,
    style,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
  };

  if (!webp.length && !jpeg.length) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(img.src)} {...common} />;
  }

  const fallback = jpeg.length ? jpeg : webp;
  return (
    <picture>
      {webp.length > 0 && <source type="image/webp" srcSet={srcSet(webp)} sizes={sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback[Math.min(fallback.length - 1, 3)].src}
        srcSet={srcSet(fallback)}
        sizes={sizes}
        {...common}
      />
    </picture>
  );
}
