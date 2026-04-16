import { ArrowLeft, CalendarDays, FolderKanban, Tags } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { cardActions, twinCases } from "../data/siteData.js";

export default function DigitalTwinDetailPage() {
  const { id } = useParams();
  const item = twinCases.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <SiteShell>
        <section className="shell detail-empty">
          <h1>项目未找到</h1>
          <Link className="button-secondary" to="/digital-twin">
            返回列表
          </Link>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="detail-hero">
        <img alt={item.title} className="detail-hero-image" src={item.cover} />
        <div className="detail-hero-overlay" />
        <div className="shell detail-hero-content">
          <Link className="back-link" to="/digital-twin">
            <ArrowLeft size={16} />
            返回数字孪生
          </Link>
          <span className="pill is-violet">{item.category}</span>
          <h1>{item.title}</h1>
        </div>
      </section>

      <section className="shell detail-layout">
        <article className="detail-article">
          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              2026年3月
            </span>
            <span>
              <FolderKanban size={16} />
              {item.category}
            </span>
            <span>
              <Tags size={16} />
              {item.tags.join("、")}
            </span>
          </div>

          <div className="detail-block">
            <h2>项目概述</h2>
            <p>{item.description}</p>
          </div>

          <div className="detail-block">
            <h2>业务挑战</h2>
            <p>{item.challenge}</p>
          </div>

          <div className="detail-block">
            <h2>解决方案</h2>
            <p>{item.solution}</p>
          </div>

          <div className="detail-block">
            <h2>项目成效</h2>
            <p>{item.outcome}</p>
          </div>
        </article>

        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <h3>核心标签</h3>
            <div className="tag-row">
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="sidebar-card">
            <h3>延展方向</h3>
            <p>后续可继续接入实时设备接口、告警系统、报表中心和权限后台。</p>
          </div>
        </aside>
      </section>

      <section className="shell content-section">
        <div className="section-header">
          <div>
            <div className="section-header-title">
              <h2>相关项目</h2>
            </div>
            <p>保持统一风格的案例详情页，后续直接接数据库即可扩展。</p>
          </div>
        </div>
        <div className="card-grid is-three">
          {twinCases
            .filter((entry) => entry.id !== item.id)
            .slice(0, 3)
            .map((entry) => (
              <ShowcaseCard
                action={cardActions.twin}
                accent="violet"
                badge={entry.category}
                description={entry.description}
                image={entry.cover}
                key={entry.id}
                tags={entry.tags}
                title={entry.title}
                to={`/digital-twin/${entry.id}`}
              />
            ))}
        </div>
      </section>
    </SiteShell>
  );
}
