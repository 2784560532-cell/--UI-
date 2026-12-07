import { BackButton } from "../components/BackButton.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { WorkCard } from "../components/WorkCard.jsx";
import { allWorks } from "../data/works.js";

export function WorksPage() {
  return (
    <main className="page">
      <SiteHeader />
      <section className="works-list-page">
        <BackButton fallbackTo="/" preferFallback>返回首页</BackButton>
        <div className="works-list-page__heading">
          <span className="detail__eyebrow">UI Works</span>
          <h1>全部UI作品</h1>
        </div>
        <div className="works-grid works-grid--list">
          {allWorks.map((work) => (
            <WorkCard backTo="/#works" key={work.slug} work={work} />
          ))}
        </div>
      </section>
    </main>
  );
}
