import { useMemo } from "react";
import { Boxes, Globe2, MoveRight, Newspaper, Orbit, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { NewsCard, ShowcaseCard } from "../components/Cards.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { useSiteContent } from "../context/SiteContentContext.jsx";
import {
  buildNavigationMaps,
  fallbackBannerMap,
  getPublicContentHref,
  mapPublicContentItem,
  resolveIconComponent
} from "../services/publicApi.js";

export default function HomePage() {
  const { bannerMap, homeSections, navigationTree, siteSettings, loading } = useSiteContent();
  const navigationMaps = useMemo(() => buildNavigationMaps(navigationTree), [navigationTree]);
  const heroBanner = bannerMap?.home || fallbackBannerMap.home;
  const vrRoot = useMemo(
    () => navigationTree.find((item) => item.path === "/vr-panorama") || null,
    [navigationTree]
  );
  const twinRoot = useMemo(
    () => navigationTree.find((item) => item.path === "/digital-twin") || null,
    [navigationTree]
  );
  const newsRoot = useMemo(
    () => navigationTree.find((item) => item.path === "/news") || null,
    [navigationTree]
  );
  const vrItems = useMemo(
    () => (homeSections?.vr || []).map((item) => mapPublicContentItem(item, navigationMaps)),
    [homeSections?.vr, navigationMaps]
  );
  const twinItems = useMemo(
    () => (homeSections?.twin || []).map((item) => mapPublicContentItem(item, navigationMaps)),
    [homeSections?.twin, navigationMaps]
  );
  const latestNews = useMemo(
    () => (homeSections?.news || []).map((item) => mapPublicContentItem(item, navigationMaps)),
    [homeSections?.news, navigationMaps]
  );
  const strengthIcons = [Sparkles, Boxes, Globe2, ShieldCheck];
  const strengthAccents = ["blue", "violet", "cyan", "emerald"];
  const strengthItems = useMemo(
    () =>
      (siteSettings?.aboutStrengths || []).slice(0, 4).map((item, index) => ({
        ...item,
        icon: strengthIcons[index % strengthIcons.length],
        accent: strengthAccents[index % strengthAccents.length]
      })),
    [siteSettings?.aboutStrengths]
  );
  const sectionMeta = {
    vr: {
      title: vrRoot?.label || "VR全景",
      description: bannerMap?.vr?.subtitle || "",
      icon: resolveIconComponent(vrRoot?.icon, Orbit),
      accent: bannerMap?.vr?.accent || "blue",
      link: vrRoot?.path || "/vr-panorama"
    },
    twin: {
      title: twinRoot?.label || "数字孪生",
      description: bannerMap?.twin?.subtitle || "",
      icon: resolveIconComponent(twinRoot?.icon, Boxes),
      accent: bannerMap?.twin?.accent || "violet",
      link: twinRoot?.path || "/digital-twin"
    },
    news: {
      title: newsRoot?.label || "新闻资讯",
      description: bannerMap?.news?.subtitle || "",
      icon: resolveIconComponent(newsRoot?.icon, Newspaper),
      accent: bannerMap?.news?.accent || "cyan",
      link: newsRoot?.path || "/news"
    }
  };

  return (
    <SiteShell>
      <section className="hero-home hero-home--immersive">
        {heroBanner?.image ? (
          <img
            alt={heroBanner?.title || "沉浸式数字化解决方案"}
            className="hero-image"
            src={heroBanner.image}
          />
        ) : null}
        <div className="hero-overlay" />
        <div className="hero-atmosphere" />

        <div className="hero-grid shell">
          <div className="hero-copy hero-copy--center">
            <h1>{heroBanner?.title || siteSettings?.siteName || "数字内容平台"}</h1>
            <p>{heroBanner?.subtitle || siteSettings?.siteDescription || ""}</p>

            <div className="hero-actions hero-actions--center">
              <Link className="button-primary" to="/vr-panorama">
                探索VR全景
              </Link>
              <Link className="button-secondary" to="/digital-twin">
                探索项目案例
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section shell hero-follow-section">
        <SectionHeader
          accent={sectionMeta.vr.accent}
          description={sectionMeta.vr.description}
          icon={sectionMeta.vr.icon}
          link={sectionMeta.vr.link}
          title={sectionMeta.vr.title}
        />
        <div className="card-grid is-three">
          {vrItems.slice(0, 3).map((item) => (
            <ShowcaseCard
              accent={item.accent}
              badge={item.category}
              compact
              description={item.summary || item.description}
              href={item.externalUrl || item.link || getPublicContentHref(item, navigationMaps)}
              hideAction
              hideIcon
              image={item.cover}
              key={item.id}
              mediaFit="contain"
              mediaRatio="16 / 9"
              tags={item.tags || []}
              title={item.title}
            />
          ))}
        </div>
        {!loading && !vrItems.length ? <div className="empty-state">暂无 VR 全景内容。</div> : null}
      </section>

      <section className="content-section section-dark">
        <div className="shell">
          <SectionHeader
            accent={sectionMeta.twin.accent}
            description={sectionMeta.twin.description}
            icon={sectionMeta.twin.icon}
            link={sectionMeta.twin.link}
            title={sectionMeta.twin.title}
          />
          <div className="card-grid is-three">
            {twinItems.slice(0, 3).map((item) => (
              <ShowcaseCard
                accent={item.accent}
                badge={item.category}
                compact
                description={item.summary || item.description}
                hideAction
                hideIcon
                hideTags
                image={item.cover}
                key={item.id}
                mediaFit="contain"
                mediaRatio="16 / 9"
                title={item.title}
                to={`/digital-twin/${item.id}`}
              />
            ))}
          </div>
          {!loading && !twinItems.length ? <div className="empty-state">暂无项目案例内容。</div> : null}
        </div>
      </section>

      <section className="shell content-section">
        <SectionHeader
          accent={sectionMeta.news.accent}
          description={sectionMeta.news.description}
          icon={sectionMeta.news.icon}
          link={sectionMeta.news.link}
          title={sectionMeta.news.title}
        />
        <div className="card-grid is-three">
          {latestNews.slice(0, 3).map((item) => (
            <NewsCard item={item} key={item.id} />
          ))}
        </div>
        {!loading && !latestNews.length ? <div className="empty-state">暂无新闻资讯内容。</div> : null}
      </section>

      {strengthItems.length ? (
        <section className="content-section section-dark">
          <div className="shell future-strip">
            <div>
              <span className="eyebrow">{siteSettings?.aboutKicker || "Capabilities"}</span>
              <h2>{siteSettings?.aboutTitle || "核心能力"}</h2>
            </div>
            <div className="future-items">
              {strengthItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article className={`future-card is-${item.accent}`} key={item.title}>
                    <div className={`future-icon is-${item.accent}`}>
                      <Icon size={18} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
            <Link className="future-link" to="/about">
              查看详情
              <MoveRight size={16} />
            </Link>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
