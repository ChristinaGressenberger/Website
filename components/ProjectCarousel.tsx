"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/lib/types";
import { asset } from "@/lib/util";

/** Horizontal slider of projects; each slide shows the project's first image. */
export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const single = projects.length === 1;

  return (
    <section className="project-carousel" aria-label="Projekte">
      <p className="section-label">Projekte</p>
      <div className="carousel-wrap">
        {!single && (
          <button type="button" className="carousel-btn prev" aria-label="Zurück" onClick={() => scroll(-1)}>‹</button>
        )}
        <div className={`carousel-track${single ? " single" : ""}`} ref={track}>
          {projects.map((p) => (
            <Link key={p.slug} className="carousel-slide" href={`/projekte/${p.slug}/`}>
              <div className="carousel-media">
                {p.images[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(p.images[0].src)} alt={p.images[0].alt || p.title} />
                )}
              </div>
              <span className="carousel-title">{p.title}</span>
            </Link>
          ))}
        </div>
        {!single && (
          <button type="button" className="carousel-btn next" aria-label="Weiter" onClick={() => scroll(1)}>›</button>
        )}
      </div>
    </section>
  );
}
