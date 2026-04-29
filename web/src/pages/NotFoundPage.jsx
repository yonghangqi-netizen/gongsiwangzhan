import { Link } from "react-router-dom";
import SiteShell from "../components/SiteShell.jsx";

export default function NotFoundPage() {
  return (
    <SiteShell>
      <section className="shell detail-empty">
        <span className="eyebrow">404</span>
        <h1>页面暂未创建</h1>
        <p>当前前端已经覆盖首页、列表页、案例详情页、新闻详情页和关于我们页面。</p>
        <Link className="button-primary" to="/">
          返回首页
        </Link>
      </section>
    </SiteShell>
  );
}
