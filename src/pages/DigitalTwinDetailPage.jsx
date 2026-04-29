import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, Layers3, Tags } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import {
  buildNavigationMaps,
  fetchPublicContentDetail,
  fetchPublicContents,
  mapPublicContentItem
} from "../services/publicApi.js";
import { useSiteContent } from "../context/SiteContentContext.jsx";

export default function DigitalTwinDetailPage() {
  const { id } = useParams();
  const { navigationTree } = useSiteContent();
  const navigationMaps = useMemo(() => buildNavigationMaps(navigationTree), [navigationTree]);
  const rootNavigation = useMemo(
    () => navigationTree.find((item) => item.path === "/digital-twin") || null,
    [navigationTree]
  );
  const projectLabel = rootNavigation?.label || "项目案例";
  const rootPath = rootNavigation?.path || "/digital-twin";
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
          fetchPublicContents({ type: "case" })
        ]);

        if (!active || detail.type !== "case") {
          return;
        }

        const mappedDetail = mapPublicContentItem(detail, navigationMaps);
        const mappedRelated = related
          .filter((entry) => entry.id !== detail.id)
          .sort((left, right) => {
            if (left.navigationId === detail.navigationId && right.navigationId !== detail.navigationId) {
              return -1;
            }

            if (right.navigationId === detail.navigationId && left.navigationId !== detail.navigationId) {
              return 1;
            }

            return 0;
          })
          .slice(0, 3)
          .map((entry) => mapPublicContentItem(entry, navigationMaps));

        setItem(mappedDetail);
        setRelatedItems(mappedRelated);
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
          <h1>正在加载项目案例</h1>
        </section>
      </SiteShell>
    );
  }

  if (notFound || !item) {
    return (
      <SiteShell>
        <section className="shell detail-empty">
          <h1>项目案例未找到</h1>
          <Link className="button-secondary" to={rootPath}>
            返回项目案例列表
          </Link>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className={`detail-hero detail-hero--immersive is-${item.accent}`}>
        <img alt={item.title} className="detail-hero-image" src={item.cover} />
        <div className="detail-hero-overlay" />
        <div className="shell detail-hero-content detail-hero-content--left">
          <Link className="back-link" to={rootPath}>
            <ArrowLeft size={16} />
            返回{projectLabel}
          </Link>
          <span className={`pill is-${item.accent}`}>{item.category}</span>
          <h1>{item.title}</h1>
          <p className="detail-hero-summary">{item.subtitle || item.summary}</p>
        </div>
      </section>

      <section className="shell detail-layout detail-layout--single">
        <article className={`detail-article detail-article--immersive is-${item.accent}`}>
          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              {item.date || "近期更新"}
            </span>
            <span>
              {DetailIcon ? <DetailIcon size={16} /> : <Layers3 size={16} />}
              {item.category || projectLabel}
            </span>
            {item.tags?.length ? (
              <span>
                <Tags size={16} />
                {item.tags.join(" / ")}
              </span>
            ) : null}
          </div>

          {item.summary ? (
            <div className="detail-block">
              <h2 className={`detail-heading is-${item.accent}`}>项目概述</h2>
              <p className="detail-lead">{item.summary}</p>
            </div>
          ) : null}

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>项目详情</h2>
            {item.bodyHtml ? (
              <div
                className="article-body article-body--rich"
                dangerouslySetInnerHTML={{ __html: item.bodyHtml }}
              />
            ) : (
              <p>{item.subtitle || "暂无项目详情内容。"}</p>
            )}
          </div>

          <div className="detail-divider" />

          <div className="section-header detail-related-header">
            <div>
              <div className="section-header-title">
                <span className={`section-icon is-${item.accent}`}>
                  {DetailIcon ? <DetailIcon size={20} /> : <Layers3 size={20} />}
                </span>
                <h2>相关项目案例</h2>
              </div>
            </div>
          </div>

          <div className="card-grid is-three">
            {relatedItems.map((entry) => (
              <ShowcaseCard
                accent={entry.accent}
                badge={entry.category}
                description={entry.summary || entry.description}
                icon={entry.icon}
                image={entry.cover}
                key={entry.id}
                mediaFit="contain"
                mediaRatio="16 / 9"
                title={entry.title}
                to={`/digital-twin/${entry.id}`}
              />
            ))}
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
