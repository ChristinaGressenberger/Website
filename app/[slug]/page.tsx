import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Img from "@/components/Img";
import ProjectCarousel from "@/components/ProjectCarousel";
import Nav from "@/components/Nav";
import { getService } from "@/lib/crystallize";
import { Lines } from "@/lib/util";

// Render per request so new/changed Crystallize products appear without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await getService((await params).slug);
  if (!page) return {};
  return { title: `${page.title.join(" ")} — Christina Gressenberger` };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const page = await getService((await params).slug);
  if (!page) notFound();

  return (
    <>
      <Nav />
      <div className="wrap">
        <section className="split-hero service">
          <div className="split-text">
            <h1 className="display-h"><Lines lines={page.title} /></h1>
            {page.tags.length > 0 && (
              <ul className="tag-list">
                {page.tags.map((t) => (
                  <li key={t.label}>{t.href ? <Link href={t.href}>{t.label}</Link> : t.label}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="split-media"><Img img={page.heroImage} priority /></div>
        </section>

        {page.eyebrow && <p className="eyebrow">{page.eyebrow}</p>}
        <p className="lead-quote"><Lines lines={page.lead.split("|")} /></p>

        <section className={`service-copy${page.slug === "basic-homestyling" ? " home-styling" : ""}`} dangerouslySetInnerHTML={{ __html: page.body }} />

        {page.projects && page.projects.length > 0 && <ProjectCarousel projects={page.projects} />}

        {page.banner && <div className="gallery-banner"><Img img={page.banner} sizes="(max-width: 940px) 100vw, 940px" /></div>}
        {(page.galleryLeft.length > 0 || page.galleryRight.length > 0) && (
          <div className="gallery-columns">
            <div className="gallery-col col-left">
              {page.galleryLeft.map((i) => <Img key={i.src} img={i} />)}
            </div>
            <div className="gallery-col col-right">
              {page.galleryRight.map((i) => <Img key={i.src} img={i} />)}
            </div>
          </div>
        )}

        {page.dates && (
          <div className="dates">
            <h2>Termine</h2>
            <div dangerouslySetInnerHTML={{ __html: page.dates }} />
          </div>
        )}

        <Contact />
      </div>
    </>
  );
}
