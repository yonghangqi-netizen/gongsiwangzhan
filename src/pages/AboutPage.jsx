import PageBanner from "../components/PageBanner.jsx";
import SiteShell from "../components/SiteShell.jsx";
import {
  aboutIntro,
  aboutStats,
  contacts,
  pageBanners,
  strengths,
  team
} from "../data/siteData.js";

export default function AboutPage() {
  const accentOrder = ["blue", "violet", "emerald", "amber"];

  return (
    <SiteShell>
      <PageBanner {...pageBanners.about} />

      <section className="shell page-section page-section--immersive">
        <div className="center-copy">
          <span className="eyebrow">Company Profile</span>
          <h2>公司简介</h2>
          <p>{aboutIntro}</p>
        </div>

        <div className="stats-grid">
          {aboutStats.map((item, index) => {
            const Icon = item.icon;
            const accent = accentOrder[index % accentOrder.length];

            return (
              <article className="stat-card" key={item.label}>
                <span className={`intro-icon is-${accent}`}>
                  <Icon size={22} />
                </span>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-dark">
        <div className="shell page-section">
          <div className="center-copy">
            <span className="eyebrow">Core Strength</span>
            <h2>核心优势</h2>
          </div>
          <div className="feature-grid">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article className="feature-card" key={item.title}>
                  <span className={`intro-icon is-${item.accent}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell page-section">
        <div className="center-copy">
          <span className="eyebrow">Leadership</span>
          <h2>核心团队</h2>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <img alt={member.name} src={member.avatar} />
              <h3>{member.name}</h3>
              <span>{member.role}</span>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-dark">
        <div className="shell page-section">
          <div className="center-copy">
            <span className="eyebrow">Contact</span>
            <h2>联系我们</h2>
          </div>
          <div className="contact-grid">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <article className="contact-card" key={item.label}>
                  <span className={`intro-icon is-${item.accent}`}>
                    <Icon size={22} />
                  </span>
                  <h3>{item.label}</h3>
                  <p>{item.value}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
