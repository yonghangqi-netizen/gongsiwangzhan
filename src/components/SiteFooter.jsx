import { Link } from "react-router-dom";
import {
  contacts,
  footerServices,
  navigation,
  quickFacts,
  siteName
} from "../data/siteData.js";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro">
          <div className="brand footer-brand">
            <span className="brand-badge">VR</span>
            <span className="brand-wordmark">{siteName}</span>
          </div>
          <p>
            专注 VR 全景、数字孪生与三维可视化，用更完整的空间叙事和交互体验承载品牌与业务内容。
          </p>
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
            {navigation.map((item) => (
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
          </ul>
        </div>
      </div>

      <div className="shell footer-copy">
        <p>© 2026 {siteName} 版权所有 | 京ICP备XXXXXXXX号</p>
      </div>
    </footer>
  );
}
