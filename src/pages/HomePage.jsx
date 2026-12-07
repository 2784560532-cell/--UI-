import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { WorkCard } from "../components/WorkCard.jsx";
import { allWorks, assetPaths } from "../data/works.js";

export function HomePage() {
  return (
    <main className="page page--home">
      <SiteHeader />
      <section className="hero" aria-label="菜心设计铺作品集首页视觉">
        <video
          aria-hidden="true"
          autoPlay
          className="hero__media"
          loop
          muted
          playsInline
          poster={assetPaths.hero}
        >
          <source src={assetPaths.heroVideo} type="video/mp4" />
        </video>
      </section>
      <section className="works-section" id="works">
        <div className="section-heading">
          <div>
            <h1>UI Works</h1>
            <p>
              <span>UI</span>作品
            </p>
          </div>
          <Link className="more-link" to="/works" aria-label="查看更多作品">
            查看更多
            <ArrowRight size={15} strokeWidth={1.8} />
          </Link>
        </div>
        <div className="works-grid">
          {allWorks.map((work) => (
            <WorkCard backTo="/#works" key={work.slug} work={work} />
          ))}
        </div>
      </section>
    </main>
  );
}
