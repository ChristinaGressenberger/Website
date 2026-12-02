/** Pre-sized renditions served by the Crystallize media CDN (same image, different widths/formats). */
export type ImgVariant = { src: string; width: number };
export type Img = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  variants?: ImgVariant[];
};
export type Tag = { label: string; href?: string };

export type ServicePage = {
  slug: string;
  /** Which Crystallize folder the product lives in: /portfolio or /workshops */
  kind: "portfolio" | "workshop";
  /** Heading lines, rendered with <br> between them. */
  title: string[];
  tags: Tag[];
  heroImage: Img;
  /** Lead text; "|" marks a line break. */
  lead: string;
  eyebrow?: string;
  /** HTML (p, h2, ul, blockquote, .text-emphasis) rendered inside .service-copy */
  body: string;
  banner?: Img;
  galleryLeft: Img[];
  galleryRight: Img[];
  /** HTML shown under "Termine" (workshop pages only) */
  dates?: string;
  /** Portfolio card on the home page */
  card?: { title: string[]; image: Img };
  /** Workshop card on the home page */
  workshop?: { title: string; sub: string[]; info: string[]; cta: string };
  /** Linked "projekte" (portfolio pages): shown as a carousel. */
  projects?: Project[];
};

/** Crystallize shape "projekt": title (uberschrift), paragraph collection (body), images (bilder). */
export type Project = {
  slug: string;
  title: string;
  paragraphs: { title?: string; html?: string }[];
  /** "bilder" first, then images attached to paragraphs. */
  images: Img[];
};
