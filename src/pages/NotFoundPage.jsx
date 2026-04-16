import { Link } from "react-router-dom";
import SiteShell from "../components/SiteShell.jsx";

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="shell detail-empty">
        <span className="eyebrow">404</span>
        <h1>页面尚未创建</h1>
        <p>当前前端页面已覆盖主页、案例列表、案例详情、新闻详情与关于我们。</p>
        <Link className="button-primary" to="/">
          返回首页
        </Link>
      </section>
    </SiteShell>
  );
}
