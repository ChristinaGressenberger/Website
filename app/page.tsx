import Link from "next/link";
import Contact from "@/components/Contact";
import Img from "@/components/Img";
import Nav from "@/components/Nav";
import { getHome, getHomePortfolio, getServices } from "@/lib/crystallize";
import { asset, Lines } from "@/lib/util";
import type { ServicePage } from "@/lib/types";

// Render per request; Crystallize responses are cached for ~60s (see lib/crystallize.ts).
export const dynamic = "force-dynamic";

function PortfolioBlock({ page, right }: { page: ServicePage; right?: boolean }) {
  if (!page.card) return null;
  return (
    <Link id={`portfolio-${page.slug}`} className={`portfolio-block${right ? " align-right" : ""}`} href={`/${page.slug}/`}>
      <h3 className="display-h"><Lines lines={page.card.title} /></h3>
      <ul className="tag-list">
        {page.tags.map((t) => <li key={t.label}>{t.label}</li>)}
      </ul>
      <div className="portfolio-media"><Img img={page.card.image} /></div>
    </Link>
  );
}

export default async function Home() {
  const [services, portfolio, h] = await Promise.all([getServices(), getHomePortfolio(), getHome()]);
  const workshops = services.filter((s) => s.kind === "workshop" && s.workshop);

  return (
    <>
      <Nav />
      <div className="wrap">
        {/* HERO */}
        <section className="split-hero hero" id="top">
          <div className="split-text">
            <h1 className="display-h">Room<br />Art.</h1>
            <ul className="hero-tags">
              {portfolio.map((p) => (
                <li key={p.slug}><a href={`#portfolio-${p.slug}`}>{p.title.join(" ")}</a></li>
              ))}
            </ul>
          </div>
          <div className="split-media">
            <img src={asset("/assets/hero-portrait.jpg")} alt="Christina Gressenberger" />
          </div>
        </section>

        {/* INTRO */}
        <section className="intro">
          <h2>{h.introTitle} <span className="titles">{h.introTitles}</span></h2>
          <div dangerouslySetInnerHTML={{ __html: h.introText }} />
          <blockquote>{h.introQuote}</blockquote>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio">
          <p className="section-label">Leistungsportfolio</p>
          <div className="portfolio-columns">
            <div className="portfolio-col col-left">
              {portfolio.filter((_, i) => i % 2 === 0).map((p) => (
                <PortfolioBlock key={p.slug} page={p} />
              ))}
            </div>
            <div className="portfolio-col col-right">
              {portfolio.filter((_, i) => i % 2 === 1).map((p) => (
                <PortfolioBlock key={p.slug} page={p} right />
              ))}
            </div>
          </div>
          <div className="portfolio-quote">
            <blockquote>{h.portfolioQuote}</blockquote>
          </div>
        </section>

        {/* WORKSHOPS */}
        <section id="workshops" className="workshops">
          <p className="section-label">Workshops</p>
          <div className="workshops-hero">
            <div className="split-text">
              <h2 className="display-h">Get<br />Creative.</h2>
            </div>
            <div className="split-media">
              <img src={asset("/assets/workshops-creative.jpg")} alt="Get Creative" loading="lazy" />
            </div>
          </div>

          <div className="workshop-grid">
            {workshops.map((p) => (
              <div className="workshop-item" key={p.slug}>
                <Link className="workshop-card" href={`/${p.slug}/`}>
                  <h4>{p.workshop!.title}</h4>
                  <p className="sub"><Lines lines={p.workshop!.sub} /></p>
                </Link>
                <p className="datetime"><Lines lines={p.workshop!.info} /></p>
                <Link className="cta" href="/#kontakt">{p.workshop!.cta}</Link>
              </div>
            ))}
          </div>

          <blockquote>{h.workshopsQuote}</blockquote>
        </section>

        {/* ABOUT */}
        <section id="about" className="about">
          <p className="section-label">About</p>
          <div className="split-hero">
            <div className="split-text">
              <h2 className="display-h">About Me.</h2>
            </div>
            <div className="split-media">
              <img src={asset("/assets/about-me.jpg")} alt="Christina Gressenberger" loading="lazy" />
            </div>
          </div>

          <div className="about-copy">
            <div dangerouslySetInnerHTML={{ __html: h.aboutText }} />
            <blockquote>{h.aboutQuote}<span className="attribution">{h.aboutQuoteAuthor}</span></blockquote>
          </div>
        </section>

        <Contact />
      </div>
    </>
  );
}
