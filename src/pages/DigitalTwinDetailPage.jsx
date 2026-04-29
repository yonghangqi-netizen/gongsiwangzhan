import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, Check, ExternalLink, Layers3, Mail, Phone, Share2, Tags } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { setDocumentMetadata } from "../utils/seo.js";
import {
  buildNavigationMaps,
  fetchPublicContentDetail,
  fetchPublicContents,
  mapPublicContentItem
} from "../services/publicApi.js";
import { useSiteContent } from "../context/SiteContentContext.jsx";

export default function DigitalTwinDetailPage() {
  const { id } = useParams();
  const { navigationTree, siteSettings } = useSiteContent();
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
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    if (!copied) {
      return undefined;
    }

    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!item) {
      return undefined;
    }

    return setDocumentMetadata({
      title: `${item.title} | ${siteSettings?.siteName || "站点"}`,
      description: item.summary || item.subtitle || siteSettings?.seoDescription || "",
      keywords: item.tags?.length ? item.tags.join(",") : siteSettings?.seoKeywords || ""
    });
  }, [item, siteSettings]);

  const contactItems = useMemo(
    () =>
      [
        siteSettings?.contactPhone
          ? { icon: Phone, label: "电话咨询", value: siteSettings.contactPhone, href: `tel:${siteSettings.contactPhone}` }
          : null,
        siteSettings?.contactEmail
          ? { icon: Mail, label: "邮件沟通", value: siteSettings.contactEmail, href: `mailto:${siteSettings.contactEmail}` }
          : null
      ].filter(Boolean),
    [siteSettings]
  );
  const DetailIcon = item?.icon;

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      const input = document.createElement("input");
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
    }
  }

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
            <button
              className={`share-chip is-${item.accent} ${copied ? "is-copied" : ""}`}
              onClick={handleShare}
              type="button"
            >
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              {copied ? "链接已复制" : "分享案例"}
            </button>
          </div>

          {item.summary ? (
            <div className="detail-block">
              <h2 className={`detail-heading is-${item.accent}`}>项目概述</h2>
              <p className="detail-lead">{item.summary}</p>
            </div>
          ) : null}

          {item.tags?.length ? (
            <div className="detail-block">
              <h2 className={`detail-heading is-${item.accent}`}>项目标签</h2>
              <div className="detail-tag-cloud">
                {item.tags.map((tag) => (
                  <span className={`tag is-${item.accent}`} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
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

          <div className={`detail-cta is-${item.accent}`}>
            <div className="detail-cta-copy">
              <span className="mini-label">方案延展</span>
              <h3 className="detail-cta-title">想把类似方案落到你的业务场景里？</h3>
              <p>
                {siteSettings?.siteName || "我们"}
                可以继续协助梳理需求、场景建模和交互展示方式，把案例页进一步转成可执行的项目方案。
              </p>
            </div>
            {contactItems.length ? (
              <div className="detail-cta-grid">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <a className="detail-contact-card" href={href} key={label}>
                    <span className={`section-icon is-${item.accent}`}>
                      <Icon size={18} />
                    </span>
                    <div>
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </div>
                  </a>
                ))}
              </div>
            ) : null}
            <div className="detail-cta-actions">
              <Link className="button-secondary" to="/about">
                查看服务能力
              </Link>
              {item.externalUrl ? (
                <a className="button-secondary" href={item.externalUrl} rel="noreferrer" target="_blank">
                  查看外部演示
                  <ExternalLink size={16} />
                </a>
              ) : null}
            </div>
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
          {!relatedItems.length ? <div className="detail-related-empty">更多项目案例正在持续整理中。</div> : null}
        </article>
      </section>
    </SiteShell>
  );
}
