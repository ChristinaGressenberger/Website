"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/types";
import { asset } from "@/lib/util";

/** Horizontal slider of projects; each slide shows the project's first image. */
export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  // fits: all slides visible -> centered, no arrows. canPrev/canNext: movement possible in that direction.
  const [state, setState] = useState({ fits: true, canPrev: false, canNext: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const fits = max <= 2;
    setState({ fits, canPrev: !fits && el.scrollLeft > 2, canNext: !fits && el.scrollLeft < max - 2 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // images load after first measure and can change layout
    el.querySelectorAll("img").forEach((img) => img.addEventListener("load", measure));
    return () => ro.disconnect();
  }, [measure, projects]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="project-carousel" aria-label="Projekte">
      <p className="section-label">Projekte</p>
      <div className="carousel-wrap">
        {state.canPrev && (
          <button type="button" className="carousel-btn prev" aria-label="Zurück" onClick={() => scroll(-1)}>‹</button>
        )}
        <div
          className={`carousel-track${state.fits ? " fits" : ""}`}
          ref={track}
          onScroll={measure}
        >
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
        {state.canNext && (
          <button type="button" className="carousel-btn next" aria-label="Weiter" onClick={() => scroll(1)}>›</button>
        )}
      </div>
    </section>
  );
}
