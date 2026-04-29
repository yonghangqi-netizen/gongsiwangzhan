import {
  Award,
  Boxes,
  CalendarDays,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  WalletCards
} from "lucide-react";
import PageBanner from "../components/PageBanner.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { useSiteContent } from "../context/SiteContentContext.jsx";
import { fallbackBannerMap } from "../services/publicApi.js";

const statIcons = [CalendarDays, Users, Globe2, Award];
const strengthIcons = [Sparkles, Boxes, Globe2, ShieldCheck];
const accentOrder = ["blue", "violet", "emerald", "amber"];
const contactMetaMap = {
  phone: { icon: Phone, accent: "blue" },
  email: { icon: Mail, accent: "violet" },
  address: { icon: MapPin, accent: "emerald" },
  wechat: { icon: WalletCards, accent: "amber" },
  hours: { icon: Clock3, accent: "cyan" }
};

export default function AboutPage() {
  const { bannerMap, siteSettings } = useSiteContent();
  const aboutStats = siteSettings?.aboutStats || [];
  const aboutStrengths = siteSettings?.aboutStrengths || [];
  const aboutTeam = siteSettings?.aboutTeam || [];

  const contactItems = (siteSettings?.contacts || []).map((item) => ({
    ...item,
    ...(contactMetaMap[item.type] || contactMetaMap.address)
  }));

  if (siteSettings?.contactHours) {
    contactItems.push({
      label: "服务时间",
      value: siteSettings.contactHours,
      icon: Clock3,
      accent: "cyan"
    });
  }

  return (
    <SiteShell>
      <PageBanner {...(bannerMap?.about || fallbackBannerMap.about)} />

      <section className="shell page-section page-section--immersive">
        <div className="center-copy">
          <span className="eyebrow">{siteSettings?.aboutKicker || "Company Profile"}</span>
          <h2>{siteSettings?.aboutTitle || "关于我们"}</h2>
          <p>{siteSettings?.aboutIntro}</p>
        </div>

        <div className="stats-grid">
          {aboutStats.map((item, index) => {
            const Icon = statIcons[index % statIcons.length];
            const accent = accentOrder[index % accentOrder.length];

            return (
              <article className="stat-card" key={`${item.label}-${item.value}`}>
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
            {aboutStrengths.map((item, index) => {
              const Icon = strengthIcons[index % strengthIcons.length];
              const accent = accentOrder[index % accentOrder.length];

              return (
                <article className="feature-card" key={item.title}>
                  <span className={`intro-icon is-${accent}`}>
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
          {aboutTeam.map((member) => (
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
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <article className="contact-card" key={`${item.label}-${item.value}`}>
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
