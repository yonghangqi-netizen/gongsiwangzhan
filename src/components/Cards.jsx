import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export function ShowcaseCard({
  accent = "blue",
  badge,
  compact = false,
  title,
  singleLineTitle = false,
  description,
  singleLineDescription = false,
  hideAction = false,
  hideIcon = false,
  hideTags = false,
  image,
  action,
  to,
  href,
  tags,
  icon: Icon,
  mediaFit = "cover",
  mediaRatio
}) {
  const cardClassName = `showcase-card is-${accent}${compact ? " is-compact" : ""}${mediaFit === "contain" ? " has-media-contain" : ""}${singleLineTitle ? " has-single-line-title" : ""}${singleLineDescription ? " has-single-line-description" : ""}`;
  const showTopTagRow = !compact && mediaFit === "contain" && tags?.length;
  const showMediaMeta = !compact && mediaFit === "contain" && (badge || (Icon && !hideIcon));
  const body = (
    <>
      <div className="showcase-media" style={mediaRatio ? { aspectRatio: mediaRatio } : undefined}>
        {showMediaMeta ? (
          <div className="showcase-media-meta">
            {badge ? (
              <span className={`pill is-${accent}`}>
                {Icon && !hideIcon ? <Icon size={12} /> : null}
                {badge}
              </span>
            ) : Icon && !hideIcon ? (
              <span className={`pill is-${accent}`}>
                <Icon size={12} />
              </span>
            ) : null}
          </div>
        ) : null}
        {compact && tags?.length && !hideTags ? (
          <div className="showcase-media-tag-row">
            {tags.map((tag) => (
              <span className="showcase-media-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <img alt={title} src={image} style={{ objectFit: mediaFit }} />
        <div className={`showcase-media-glow is-${accent}`} />
      </div>
      <div className="showcase-body">
        {!showMediaMeta ? (
          <div className="card-topline">
            {badge ? (
              <span className={`pill is-${accent}`}>
                {Icon ? <Icon size={14} /> : null}
                {badge}
              </span>
            ) : null}
            {Icon && !hideIcon ? (
              <span className={`showcase-card-icon is-${accent}`}>
                <Icon size={16} />
              </span>
            ) : null}
          </div>
        ) : null}
        {showTopTagRow ? (
          <div className="tag-row tag-row--above-title">
            {tags.map((tag) => (
              <span className={`tag is-${accent}`} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
        {tags?.length && !hideTags && !compact && !showTopTagRow ? (
          <div className="tag-row">
            {tags.map((tag) => (
              <span className={`tag is-${accent}`} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        {action && !hideAction ? (
          <div className={`card-action is-${accent}`}>
            <span>{action}</span>
            {href ? <ExternalLink size={15} /> : <ArrowRight size={15} />}
          </div>
        ) : null}
      </div>
    </>
  );

  if (to) {
    return (
      <Link className={cardClassName} to={to}>
        {body}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        className={cardClassName}
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {body}
      </a>
    );
  }

  return <article className={cardClassName}>{body}</article>;
}

export function NewsCard({ item, featured = false }) {
  const Icon = item.icon;

  return (
    <Link
      className={`news-card is-${item.accent} ${featured ? "is-featured" : ""}`}
      to={`/news/${item.id}`}
    >
      <div className="showcase-media">
        <img alt={item.title} src={item.cover} />
        <div className={`showcase-media-glow is-${item.accent}`} />
      </div>
      <div className="showcase-body">
        <div className="news-card-topline">
          <span className={`pill is-${item.accent}`}>
            {Icon ? <Icon size={14} /> : null}
            {item.category}
          </span>
          <span className="news-date">{item.date}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className={`card-action is-${item.accent}`}>
          <span>阅读详情</span>
          <ArrowRight size={15} />
        </div>
      </div>
    </Link>
  );
}
