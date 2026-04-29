import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, Layers3, Newspaper, Share2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { NewsCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import {
  buildNavigationMaps,
  fetchPublicContentDetail,
  fetchPublicContents,
  mapPublicContentItem
} from "../services/publicApi.js";
import { useSiteContent } from "../context/SiteContentContext.jsx";

export default function NewsDetailPage() {
  const { id } = useParams();
  const { navigationTree } = useSiteContent();
  const navigationMaps = useMemo(() => buildNavigationMaps(navigationTree), [navigationTree]);
  const [item, setItem] = useState(null);
  const [relatedItems, setRelatedItems] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setNotFound(false);

      try {
        const [detail, related] = await Promise.all([
          fetchPublicContentDetail(id),
          fetchPublicContents({ type: "news" })
        ]);

        if (!active || detail.type !== "news") {
          return;
        }

        setItem(mapPublicContentItem(detail, navigationMaps));
        setRelatedItems(
          related
            .filter((entry) => entry.id !== detail.id)
            .slice(0, 3)
            .map((entry) => mapPublicContentItem(entry, navigationMaps))
        );
        setNotFound(false);
      } catch {
        if (!active) {
          return;
        }

        setItem(null);
        setRelatedItems([]);
        setNotFound(true);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [id, navigationMaps]);

  const DetailIcon = item?.icon;

  if (loading && !item) {
    return (
      <SiteShell>
        <section className="shell detail-empty">
          <h1>正在加载新闻</h1>
        </section>
      </SiteShell>
    );
  }

  if (notFound || !item) {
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
          <span className={`pill is-${item.accent}`}>{item.category || "新闻资讯"}</span>
          <h1>{item.title}</h1>
          <p className="detail-hero-summary">{item.subtitle || item.summary}</p>
        </div>
      </section>

      <section className="shell detail-layout detail-layout--single">
        <article className={`detail-article detail-article--immersive is-${item.accent}`}>
          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              {item.date || "近期发布"}
            </span>
            <span>
              {DetailIcon ? <DetailIcon size={16} /> : <Newspaper size={16} />}
              {item.category || "新闻资讯"}
            </span>
            <span className="share-chip">
              <Share2 size={16} />
              分享
            </span>
          </div>

          {item.summary ? (
            <div className="detail-block">
              <h2 className={`detail-heading is-${item.accent}`}>内容摘要</h2>
              <p className="detail-lead">{item.summary}</p>
            </div>
          ) : null}

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>正文内容</h2>
            {item.bodyHtml ? (
              <div className="article-body article-body--rich" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
            ) : item.content?.length ? (
              <div className="article-body">
                {item.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p>暂无正文内容。</p>
            )}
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
            {relatedItems.map((entry) => (
              <NewsCard item={entry} key={entry.id} />
            ))}
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
