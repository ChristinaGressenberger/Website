import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Img from "@/components/Img";
import Nav from "@/components/Nav";
import { getProject } from "@/lib/crystallize";

// Render per request so new/changed Crystallize projects appear without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return project ? { title: `${project.title} — Christina Gressenberger` } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  // Images alternate left / right; the right column is offset (see .gallery-col.col-right).
  const left = project.images.filter((_, i) => i % 2 === 0);
  const right = project.images.filter((_, i) => i % 2 === 1);

  return (
    <>
      <Nav />
      <div className="wrap">
        <h1 className="display-h project-title">{project.title}</h1>

        <section className="service-copy">
          {project.paragraphs.map((p, i) => (
            <div key={i} className="copy-paragraph">
              {p.title && <h2>{p.title}</h2>}
              {p.html && <div dangerouslySetInnerHTML={{ __html: p.html }} />}
            </div>
          ))}
        </section>

        {project.images.length > 0 && (
          <div className="gallery-columns">
            <div className="gallery-col col-left">
              {left.map((i) => <Img key={i.src} img={i} />)}
            </div>
            <div className="gallery-col col-right">
              {right.map((i) => <Img key={i.src} img={i} />)}
            </div>
          </div>
        )}

        <Contact />
      </div>
    </>
  );
}
