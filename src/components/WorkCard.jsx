import { Link } from "react-router-dom";

export function WorkCard({ backTo, work }) {
  const detailPath = `/works/${work.slug}`;
  const detailState = {
    backTo: backTo || "/#works",
  };

  return (
    <article className="work-card">
      <div className="work-card__surface">
        <Link className="work-card__media" to={detailPath} state={detailState} aria-label={`查看${work.title}`}>
          <img
            className="work-card__thumbnail"
            src={work.thumbnail}
            alt={work.title}
            loading="lazy"
            style={work.thumbnailPosition ? { objectPosition: work.thumbnailPosition } : undefined}
          />
        </Link>
        <div className="work-card__body">
          <Link className="work-card__title" to={detailPath} state={detailState}>
            {work.title}
          </Link>
          <p>{work.summary}</p>
        </div>
      </div>
    </article>
  );
}
