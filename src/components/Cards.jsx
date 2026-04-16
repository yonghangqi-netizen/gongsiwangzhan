import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export function ShowcaseCard({
  accent = "blue",
  badge,
  title,
  description,
  image,
  action,
  to,
  href,
  tags
}) {
  const body = (
    <>
      <div className="showcase-media">
        <img alt={title} src={image} />
        <div className={`showcase-media-glow is-${accent}`} />
      </div>
      <div className="showcase-body">
        {badge ? <span className={`pill is-${accent}`}>{badge}</span> : null}
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
        {tags?.length ? (
          <div className="tag-row">
            {tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        {action ? (
          <div className="card-action">
            <span>{action}</span>
            {href ? <ExternalLink size={15} /> : <ArrowRight size={15} />}
          </div>
        ) : null}
      </div>
    </>
  );

  if (to) {
    return (
      <Link className={`showcase-card is-${accent}`} to={to}>
        {body}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        className={`showcase-card is-${accent}`}
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {body}
      </a>
    );
  }

  return <article className={`showcase-card is-${accent}`}>{body}</article>;
}

export function NewsCard({ item, featured = false }) {
  return (
    <Link className={`news-card ${featured ? "is-featured" : ""}`} to={`/news/${item.id}`}>
      <div className="showcase-media">
        <img alt={item.title} src={item.cover} />
        <div className="showcase-media-glow is-cyan" />
      </div>
      <div className="showcase-body">
        <span className="news-date">{item.date}</span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="card-action">
          <span>阅读详情</span>
          <ArrowRight size={15} />
        </div>
      </div>
    </Link>
  );
}
