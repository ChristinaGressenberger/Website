import { seedHome, type HomeContent } from "@/content/home";
import { seedServices } from "@/content/services";
import type { Img, ImgVariant, Project, ServicePage, Tag } from "./types";

/**
 * Crystallize Catalogue API client.
 *
 * Portfolio items and workshops are Crystallize PRODUCTS (two product shapes):
 *   /portfolio/<slug>   shape "portfolio-item" -> Interior Design, Marketing, Fine Art Painting
 *   /workshops/<slug>   shape "workshop"       -> Basic Homestyling, Your Art, Business Art
 * Shape definitions: crystallize/shapes.json
 * Each product has one default variant (SKU = slug; price may be set for
 * workshops but is not displayed). Page content lives in product components:
 *
 *  id              type         notes
 *  --------------- ------------ ------------------------------------------
 *  title           singleLine   lines separated by "|"  e.g. "Fine Art|Painting"
 *  tags            richText     one tag per line; "Label => /path/" adds a link
 *  hero-image      images       first image used
 *  eyebrow         singleLine   optional
 *  lead            singleLine   "|" = line break
 *  body            richText     headings, paragraphs, lists, quotes
 *  banner          images       optional
 *  gallery-left    images       optional
 *  gallery-right   images       optional
 *  dates           richText     optional (workshops)
 *  card-title      singleLine   optional, portfolio card ("Marke-|ting.")
 *  card-image      images       optional, portfolio card
 *  workshop-title  singleLine   optional, workshop card
 *  workshop-sub    singleLine   "|" = line break
 *  workshop-info   singleLine   "|" = line break
 *  workshop-cta    singleLine
 *
 * If CRYSTALLIZE_TENANT_IDENTIFIER is unset or a document is missing/empty,
 * the matching seed entry in content/services.ts is used instead.
 */

const TENANT = process.env.CRYSTALLIZE_TENANT_IDENTIFIER;
const LANGUAGE = process.env.CRYSTALLIZE_LANGUAGE || "de";

/** Shown on the home page when the home document has no linked portfolio items. */
const DEFAULT_HOME_PORTFOLIO = ["interior-design", "fine-art-painting", "marketing"];

type CrystallizeImage = {
  url: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
  variants?: { url: string; width: number }[] | null;
};

type CrystallizeComponent = {
  id: string;
  content?: {
    text?: string;
    items?: { path: string }[];
    html?: string[] | string;
    plainText?: string[] | string;
    images?: CrystallizeImage[];
    paragraphs?: {
      title?: { text?: string } | null;
      body?: { html?: string[] | string } | null;
      images?: CrystallizeImage[] | null;
    }[];
  } | null;
};

const FOLDER: Record<ServicePage["kind"], string> = {
  portfolio: "/portfolio",
  workshop: "/workshops",
};

const CHILDREN_QUERY = /* GraphQL */ `
  query Children($path: String!, $language: String!) {
    catalogue(path: $path, language: $language) {
      children { path ... on Product { name } }
    }
  }
`;

const IMAGE_FRAGMENT = /* GraphQL */ `
  fragment Image on Image { url altText width height variants { url width } }
`;

const QUERY = /* GraphQL */ `
  query Page($path: String!, $language: String!) {
    catalogue(path: $path, language: $language) {
      name
      components {
        id
        content {
          ... on SingleLineContent { text }
          ... on RichTextContent { html plainText }
          ... on ImageContent { images { ...Image } }
          ... on ItemRelationsContent { items { path } }
          ... on ParagraphCollectionContent {
            paragraphs { title { text } body { html } images { ...Image } }
          }
        }
      }
    }
  }
  ${IMAGE_FRAGMENT}
`;

// Content is fetched at request time; Next's data cache keeps each response for REVALIDATE seconds,
// so Crystallize changes show up within about a minute without rebuilding the image.
const REVALIDATE = Number(process.env.CRYSTALLIZE_REVALIDATE_SECONDS || 60);

async function gql(query: string, path: string) {
  const res = await fetch(`https://api.crystallize.com/${TENANT}/catalogue`, {
    method: "POST",
    next: { revalidate: REVALIDATE },
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { path, language: LANGUAGE } }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data?.catalogue;
}

async function fetchProduct(kind: ServicePage["kind"], slug: string): Promise<CrystallizeComponent[] | null> {
  if (!TENANT) return null;
  const path = `${FOLDER[kind]}/${slug}`;
  try {
    return (await gql(QUERY, path))?.components ?? null;
  } catch (err) {
    console.warn(`[crystallize] could not load ${path}, using seed content:`, err);
    return null;
  }
}

/** Slugs of all products in a folder, so new products appear without code changes. */
async function fetchSlugs(kind: ServicePage["kind"]): Promise<string[]> {
  if (!TENANT) return [];
  try {
    const cat = await gql(CHILDREN_QUERY, FOLDER[kind]);
    return (cat?.children ?? []).map((c: { path: string }) => c.path.split("/").pop()!);
  } catch (err) {
    console.warn(`[crystallize] could not list ${FOLDER[kind]}:`, err);
    return [];
  }
}

/** Map a Crystallize image incl. its CDN renditions (webp/jpeg; the original can be many MB). */
function toImg(i: CrystallizeImage): Img {
  const variants: ImgVariant[] = (i.variants ?? []).map((v) => ({ src: v.url, width: v.width }));
  return {
    src: i.url,
    alt: i.altText || "",
    width: i.width ?? undefined,
    height: i.height ?? undefined,
    variants: variants.length ? variants : undefined,
  };
}

const escapeHtml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Body of a page as HTML. Accepts a paragraphCollection (portfolio items: each paragraph = optional
 * title + text, rendered as <div class="copy-paragraph">) or a plain richText component (workshops).
 */
function bodyHtml(c?: CrystallizeComponent["content"]): string | undefined {
  if (c?.paragraphs?.length) {
    const out = c.paragraphs
      .map((p) => {
        const title = p.title?.text?.trim();
        const text = richHtml(p.body?.html);
        if (!title && !text) return "";
        return `<div class="copy-paragraph">${title ? `<h2>${escapeHtml(title)}</h2>` : ""}${text}</div>`;
      })
      .join("");
    return out || undefined;
  }
  return richHtml(c?.html) || undefined;
}

const join = (v?: string[] | string) => (Array.isArray(v) ? v.join("\n") : v ?? "");

/**
 * Rich text HTML from Crystallize. Paragraphs that start with a typed bullet ("• ...") get the class
 * "bullet-line" (the site centers body text, bullet lines are left-aligned). Crystallize strips classes,
 * so this is added here.
 */
const richHtml = (v?: string[] | string) =>
  join(v).replace(/<p>(\s*(?:<[^>]+>\s*)*)(?=[•·▪‣-]\s)/g, '<p class="bullet-line">$1').trim();

function mapDocument(seed: ServicePage, components: CrystallizeComponent[]): ServicePage {
  const byId = new Map(components.map((c) => [c.id, c.content ?? {}]));
  const text = (id: string) => byId.get(id)?.text?.trim() || undefined;
  const html = (id: string) => richHtml(byId.get(id)?.html) || undefined;
  const plain = (id: string) => join(byId.get(id)?.plainText).trim() || undefined;
  const images = (id: string): Img[] => (byId.get(id)?.images ?? []).map(toImg);
  const lines = (v?: string) => (v ? v.split("|").map((s) => s.trim()) : undefined);

  const tags: Tag[] | undefined = plain("tags")
    ?.split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [label, href] = l.split("=>").map((s) => s.trim());
      return href ? { label, href } : { label };
    });

  const heroImage = images("hero-image")[0];
  const cardImage = images("card-image")[0];
  const cardTitle = lines(text("card-title"));
  const workshopTitle = text("workshop-title");

  return {
    ...seed,
    title: lines(text("title")) ?? seed.title,
    tags: tags ?? seed.tags,
    heroImage: heroImage ?? seed.heroImage,
    eyebrow: text("eyebrow") ?? seed.eyebrow,
    lead: text("lead") ?? seed.lead,
    body: bodyHtml(byId.get("body")) ?? seed.body,
    banner: images("banner")[0] ?? seed.banner,
    galleryLeft: images("gallery-left").length ? images("gallery-left") : seed.galleryLeft,
    galleryRight: images("gallery-right").length ? images("gallery-right") : seed.galleryRight,
    dates: html("dates") ?? seed.dates,
    card:
      cardTitle && cardImage ? { title: cardTitle, image: cardImage } : seed.card,
    workshop: workshopTitle
      ? {
          title: workshopTitle,
          sub: lines(text("workshop-sub")) ?? seed.workshop?.sub ?? [],
          info: lines(text("workshop-info")) ?? seed.workshop?.info ?? [],
          cta: text("workshop-cta") ?? seed.workshop?.cta ?? "hier Anfragen",
        }
      : seed.workshop,
  };
}

/**
 * Projects (shape "projekt", e.g. /projekte/<slug>):
 *   uberschrift  singleLine            title
 *   body         paragraphCollection   paragraphs (optional title, text, images)
 *   bilder       images                shown alternating left/right on the project page
 * They are linked from portfolio items via the "projekte" itemRelations component.
 */
async function fetchProject(path: string): Promise<Project | null> {
  if (!TENANT) return null;
  try {
    const cat = await gql(QUERY, path);
    if (!cat) return null;
    const comps: CrystallizeComponent[] = cat.components ?? [];
    const byId = new Map(comps.map((c) => [c.id, c.content ?? {}]));
    const paragraphs = (byId.get("body")?.paragraphs ?? [])
      .map((p) => ({ title: p.title?.text?.trim() || undefined, html: richHtml(p.body?.html) || undefined }))
      .filter((p) => p.title || p.html);
    const images = [
      ...(byId.get("bilder")?.images ?? []).map(toImg),
      ...(byId.get("body")?.paragraphs ?? []).flatMap((p) => (p.images ?? []).map(toImg)),
    ];
    return {
      slug: path.split("/").pop()!,
      title: byId.get("uberschrift")?.text?.trim() || cat.name || path.split("/").pop()!,
      paragraphs,
      images,
    };
  } catch (err) {
    console.warn(`[crystallize] could not load project ${path}:`, err);
    return null;
  }
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await fetchProject(`/projekte/${slug}`)) ?? undefined;
}

/** Fallback for products that exist in Crystallize but not in the seed. */
const blank = (kind: ServicePage["kind"], slug: string): ServicePage => ({
  slug,
  kind,
  title: [slug],
  tags: [],
  heroImage: { src: "", alt: "" },
  lead: "",
  body: "",
  galleryLeft: [],
  galleryRight: [],
});

export async function getServices(): Promise<ServicePage[]> {
  const kinds: ServicePage["kind"][] = ["portfolio", "workshop"];
  const remote = await Promise.all(kinds.map(async (k) => [k, await fetchSlugs(k)] as const));
  const entries = new Map<string, { kind: ServicePage["kind"]; seed: ServicePage }>();
  for (const s of seedServices) entries.set(s.slug, { kind: s.kind, seed: s });
  for (const [kind, slugs] of remote)
    for (const slug of slugs) if (!entries.has(slug)) entries.set(slug, { kind, seed: blank(kind, slug) });

  return Promise.all(
    [...entries.values()].map(async ({ kind, seed }) => {
      const components = await fetchProduct(kind, seed.slug);
      if (!components?.length) return seed;
      const page = mapDocument(seed, components);
      const linked = components.find((c) => c.id === "projekte")?.content?.items ?? [];
      if (linked.length) {
        const projects = await Promise.all(linked.map((i) => fetchProject(i.path)));
        page.projects = projects.filter((p): p is Project => !!p);
      }
      return page;
    }),
  );
}

export async function getService(slug: string): Promise<ServicePage | undefined> {
  return (await getServices()).find((s) => s.slug === slug);
}

/**
 * Portfolio items for the home page, in display order. Editors choose them by
 * linking products in the "portfolio-items" component of the document at /home.
 * Without a link list the three default items are shown.
 */
export async function getHomePortfolio(): Promise<ServicePage[]> {
  const all = await getServices();
  let slugs = DEFAULT_HOME_PORTFOLIO;
  if (TENANT) {
    try {
      const comps: CrystallizeComponent[] = (await gql(QUERY, "/home"))?.components ?? [];
      const linked = comps.find((c) => c.id === "portfolio-items")?.content?.items;
      if (linked?.length) slugs = linked.map((i) => i.path.split("/").pop()!);
    } catch (err) {
      console.warn("[crystallize] could not load /home links, using defaults:", err);
    }
  }
  return slugs
    .map((slug) => all.find((s) => s.slug === slug && s.kind === "portfolio"))
    .filter((s): s is ServicePage => !!s?.card);
}

const HOME_FIELDS: Record<keyof HomeContent, { id: string; rich?: boolean }> = {
  introTitle: { id: "intro-title" },
  introTitles: { id: "intro-titles" },
  introText: { id: "intro-text", rich: true },
  introQuote: { id: "intro-quote" },
  portfolioQuote: { id: "portfolio-quote" },
  workshopsQuote: { id: "workshops-quote" },
  aboutText: { id: "about-text", rich: true },
  aboutQuote: { id: "about-quote" },
  aboutQuoteAuthor: { id: "about-quote-author" },
  contactName: { id: "contact-name" },
  contactPhone: { id: "contact-phone" },
  contactEmail: { id: "contact-email" },
};

/** Texts of the home page / footer from the document at /home (field by field fallback to seed). */
export async function getHome(): Promise<HomeContent> {
  if (!TENANT) return seedHome;
  try {
    const comps: CrystallizeComponent[] = (await gql(QUERY, "/home"))?.components ?? [];
    const byId = new Map(comps.map((c) => [c.id, c.content ?? {}]));
    const out = { ...seedHome };
    for (const [key, { id, rich }] of Object.entries(HOME_FIELDS) as [keyof HomeContent, { id: string; rich?: boolean }][]) {
      const c = byId.get(id);
      const v = rich ? richHtml(c?.html) : c?.text?.trim();
      if (v) out[key] = v;
    }
    return out;
  } catch (err) {
    console.warn("[crystallize] could not load /home texts, using seed:", err);
    return seedHome;
  }
}
