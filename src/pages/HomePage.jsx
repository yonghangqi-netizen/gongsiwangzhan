import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { NewsCard, ShowcaseCard } from "../components/Cards.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import SiteShell from "../components/SiteShell.jsx";
import {
  homeHero,
  newsItems,
  sectionMeta,
  socialProof,
  twinCases,
  vrCases
} from "../data/siteData.js";

const vrCompactTags = {
  scenic: ["漫游导览", "热点讲解"],
  realestate: ["空间展示", "远程看房"],
  exhibition: ["展厅漫游", "内容讲解"],
  campus: ["校园导览", "品牌展示"]
};

export default function HomePage() {
  return (
    <SiteShell>
      <section className="hero-home hero-home--immersive">
        <img alt="沉浸式数字化解决方案" className="hero-image" src={homeHero.image} />
        <div className="hero-overlay" />
        <div className="hero-atmosphere" />

        <div className="hero-grid shell">
          <div className="hero-copy hero-copy--center">
            <h1>
              {homeHero.title} <em>{homeHero.highlight}</em>
            </h1>
            <p>{homeHero.subtitle}</p>

            <div className="hero-actions hero-actions--center">
              <Link className="button-primary" to="/vr-panorama">
                探索VR全景
              </Link>
              <Link className="button-secondary" to="/digital-twin">
                了解数字孪生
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
          link="/vr-panorama"
          title={sectionMeta.vr.eyebrow}
        />
        <div className="card-grid is-three">
          {vrCases.slice(0, 3).map((item) => (
            <ShowcaseCard
              accent={item.accent}
              badge={item.category}
              compact
              description={item.description}
              href={item.link}
              hideAction
              hideIcon
              image={item.cover}
              key={item.id}
              tags={vrCompactTags[item.categorySlug]}
              title={item.title}
            />
          ))}
        </div>
      </section>

      <section className="content-section section-dark">
        <div className="shell">
          <SectionHeader
            accent={sectionMeta.twin.accent}
            description={sectionMeta.twin.description}
            icon={sectionMeta.twin.icon}
            link="/digital-twin"
            title={sectionMeta.twin.eyebrow}
          />
          <div className="card-grid is-three">
            {twinCases.slice(0, 3).map((item) => (
              <ShowcaseCard
                accent={item.accent}
                badge={item.category}
                compact
                description={item.description}
                hideAction
                hideIcon
                hideTags
                image={item.cover}
                key={item.id}
                title={item.title}
                to={`/digital-twin/${item.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="shell content-section">
        <SectionHeader
          accent={sectionMeta.news.accent}
          description={sectionMeta.news.description}
          icon={sectionMeta.news.icon}
          link="/news"
          title={sectionMeta.news.eyebrow}
        />
        <div className="card-grid is-three">
          {newsItems.slice(0, 3).map((item) => (
            <NewsCard item={item} key={item.id} />
          ))}
        </div>
      </section>

      <section className="content-section section-dark">
        <div className="shell future-strip">
          <div>
            <span className="eyebrow">Next Phase</span>
            <h2>前端外观已进入细化阶段，下一步可继续衔接接口、CMS 与数据库建设。</h2>
          </div>
          <div className="future-items">
            {socialProof.map((item) => {
              const Icon = item.icon;
              return (
                <article className={`future-card is-${item.accent}`} key={item.title}>
                  <div className={`future-icon is-${item.accent}`}>
                    <Icon size={18} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
          <Link className="future-link" to="/about">
            查看团队与能力
            <MoveRight size={16} />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
