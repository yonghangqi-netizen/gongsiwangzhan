import { ArrowLeft, CalendarDays, Layers3, Newspaper, Share2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { NewsCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { newsItems } from "../data/siteData.js";

export default function NewsDetailPage() {
  const { id } = useParams();
  const item = newsItems.find((entry) => entry.id === Number(id));
  const DetailIcon = item?.icon;

  if (!item) {
    return (
      <SiteShell>
        <section className="shell detail-empty">
          <h1>新闻未找到</h1>
          <Link className="button-secondary" to="/news">
            返回新闻列表
          </Link>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className={`detail-hero detail-hero--immersive is-${item.accent} is-news`}>
        <img alt={item.title} className="detail-hero-image" src={item.cover} />
        <div className="detail-hero-overlay" />
        <div className="shell detail-hero-content detail-hero-content--left">
          <Link className="back-link" to="/news">
            <ArrowLeft size={16} />
            返回新闻列表
          </Link>
          <span className={`pill is-${item.accent}`}>{item.category}</span>
          <h1>{item.title}</h1>
          <p className="detail-hero-summary">{item.summary}</p>
        </div>
      </section>

      <section className="shell detail-layout detail-layout--single">
        <article className={`detail-article detail-article--immersive is-${item.accent}`}>
          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              {item.date}
            </span>
            <span>
              {DetailIcon ? <DetailIcon size={16} /> : <Newspaper size={16} />}
              {item.category}
            </span>
            <span className="share-chip">
              <Share2 size={16} />
              分享
            </span>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>正文内容</h2>
            <p className="detail-lead">
              这部分采用更接近编辑型专题页的排版节奏，承接首页和列表页的内容氛围，让阅读体验更沉浸。
            </p>
            <div className="article-body">
              {item.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="detail-divider" />

          <div className="section-header detail-related-header">
            <div>
              <div className="section-header-title">
                <span className={`section-icon is-${item.accent}`}>
                  {DetailIcon ? <DetailIcon size={20} /> : <Layers3 size={20} />}
                </span>
                <h2>相关新闻</h2>
              </div>
            </div>
          </div>

          <div className="card-grid is-three">
            {newsItems
              .filter((entry) => entry.id !== item.id)
              .slice(0, 3)
              .map((entry) => (
                <NewsCard item={entry} key={entry.id} />
              ))}
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
