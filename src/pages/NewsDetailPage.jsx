import { ArrowLeft, CalendarDays, Share2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { NewsCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { newsItems } from "../data/siteData.js";

export default function NewsDetailPage() {
  const { id } = useParams();
  const item = newsItems.find((entry) => entry.id === Number(id));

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
      <section className="detail-hero is-news">
        <img alt={item.title} className="detail-hero-image" src={item.cover} />
        <div className="detail-hero-overlay" />
      </section>

      <section className="shell article-stack">
        <Link className="back-link" to="/news">
          <ArrowLeft size={16} />
          返回新闻列表
        </Link>

        <article className="article-card">
          <h1>{item.title}</h1>

          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              {item.date}
            </span>
            <span className="share-chip">
              <Share2 size={16} />
              分享
            </span>
          </div>

          <div className="article-body">
            {item.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>

      <section className="shell content-section">
        <div className="section-header">
          <div>
            <div className="section-header-title">
              <h2>相关新闻</h2>
            </div>
            <p>已预留新闻详情结构，后续可扩展标签、作者、SEO 与 CMS。</p>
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
      </section>
    </SiteShell>
  );
}
