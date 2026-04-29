import { Link } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext.jsx";

export default function SiteFooter() {
  const { navigationTree, siteSettings } = useSiteContent();
  const quickLinks = (navigationTree || []).filter((item) => item?.path);
  const quickFacts = siteSettings?.quickFacts || [];
  const footerServices = siteSettings?.footerServices || [];
  const contacts = siteSettings?.contacts || [];

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro">
          <div className="brand footer-brand">
            {siteSettings?.logoUrl ? (
              <img alt={siteSettings.siteName} className="brand-logo" src={siteSettings.logoUrl} />
            ) : (
              <span className="brand-badge">VR</span>
            )}
            <div className="footer-brand-copy">
              <span className="brand-wordmark">{siteSettings?.siteName}</span>
              <span className="footer-company-name">{siteSettings?.companyName}</span>
            </div>
          </div>
          <p>{siteSettings?.footerText || siteSettings?.siteDescription}</p>
          <div className="footer-facts">
            {quickFacts.map((fact) => (
              <div className="footer-fact" key={fact.label}>
                <span>{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>快速导航</h3>
          <ul className="footer-links">
            {quickLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>核心服务</h3>
          <ul className="footer-links">
            {footerServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3>联系我们</h3>
          <ul className="footer-links">
            {contacts.map((item) => (
              <li key={item.label}>
                {item.label}：{item.value}
              </li>
            ))}
            {siteSettings?.contactHours ? <li>服务时间：{siteSettings.contactHours}</li> : null}
          </ul>
        </div>
      </div>

      <div className="shell footer-copy">
        <p>
          {siteSettings?.copyrightText}
          {siteSettings?.icpText ? ` | ${siteSettings.icpText}` : ""}
        </p>
      </div>
    </footer>
  );
}
