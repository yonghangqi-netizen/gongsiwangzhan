import { ArrowLeft, CalendarDays, Factory, Layers3, Tags } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { cardActions, twinCases } from "../data/siteData.js";

export default function DigitalTwinDetailPage() {
  const { id } = useParams();
  const item = twinCases.find((entry) => entry.id === Number(id));
  const DetailIcon = item?.icon;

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
      <section className={`detail-hero detail-hero--immersive is-${item.accent}`}>
        <img alt={item.title} className="detail-hero-image" src={item.cover} />
        <div className="detail-hero-overlay" />
        <div className="shell detail-hero-content detail-hero-content--left">
          <Link className="back-link" to="/digital-twin">
            <ArrowLeft size={16} />
            返回数字孪生
          </Link>
          <span className={`pill is-${item.accent}`}>{item.category}</span>
          <h1>{item.title}</h1>
          <p className="detail-hero-summary">{item.description}</p>
        </div>
      </section>

      <section className="shell detail-layout detail-layout--single">
        <article className={`detail-article detail-article--immersive is-${item.accent}`}>
          <div className="detail-meta">
            <span>
              <CalendarDays size={16} />
              2026 年 4 月
            </span>
            <span>
              <Factory size={16} />
              {item.category}
            </span>
            <span>
              <Tags size={16} />
              {item.tags.join(" / ")}
            </span>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>项目概述</h2>
            <p className="detail-lead">
              这是一个面向真实运营场景的数字孪生项目，重点不在于单纯展示三维，而是让空间、
              数据和事件之间建立可以被持续使用的关联。
            </p>
            <p>{item.description}</p>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>建设挑战</h2>
            <p>{item.challenge}</p>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>方案架构</h2>
            <p>{item.solution}</p>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>核心能力</h2>
            <ul className="detail-list">
              <li>三维空间底座承载产线、建筑或园区结构，让复杂系统获得更直观的全局视角。</li>
              <li>实时状态联动把设备告警、能耗曲线和业务事件映射到具体空间节点上。</li>
              <li>多角色工作台支持管理层、运维人员和项目团队在同一套视图中协同判断。</li>
              <li>可扩展的数据接口为后续接入后台、CMS 和数据库能力预留结构化入口。</li>
            </ul>
          </div>

          <div className="detail-block">
            <h2 className={`detail-heading is-${item.accent}`}>项目成效</h2>
            <p>{item.outcome}</p>
          </div>

          <div className="detail-divider" />

          <div className="section-header detail-related-header">
            <div>
              <div className="section-header-title">
                <span className={`section-icon is-${item.accent}`}>
                  {DetailIcon ? <DetailIcon size={20} /> : <Layers3 size={20} />}
                </span>
                <h2>相关项目</h2>
              </div>
            </div>
          </div>

          <div className="card-grid is-three">
            {twinCases
              .filter((entry) => entry.id !== item.id)
              .slice(0, 3)
              .map((entry) => (
                <ShowcaseCard
                  action={cardActions.twin}
                  accent={entry.accent}
                  badge={entry.category}
                  description={entry.description}
                  icon={entry.icon}
                  image={entry.cover}
                  key={entry.id}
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
