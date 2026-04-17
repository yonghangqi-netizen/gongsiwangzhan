import { useSearchParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import FilterTabs from "../components/FilterTabs.jsx";
import PageBanner from "../components/PageBanner.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { cardActions, navigation, pageBanners, vrCases } from "../data/siteData.js";

export default function VrPanoramaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const current = searchParams.get("category") || "all";
  const categories = navigation.find((item) => item.path === "/vr-panorama").children;
  const cases = current === "all" ? vrCases : vrCases.filter((item) => item.categorySlug === current);

  return (
    <SiteShell>
      <PageBanner {...pageBanners.vr} />

      <section className="shell page-section page-section--immersive">
        <FilterTabs
          accent="blue"
          current={current}
          items={categories}
          onChange={(next) =>
            setSearchParams(next === "all" ? {} : { category: next }, { replace: true })
          }
        />

        <div className="card-grid is-three">
          {cases.map((item) => (
            <ShowcaseCard
              action={cardActions.vr}
              accent={item.accent}
              badge={item.category}
              description={item.description}
              href={item.link}
              icon={item.icon}
              image={item.cover}
              key={item.id}
              title={item.title}
            />
          ))}
        </div>

        {cases.length === 0 ? <div className="empty-state">该分类暂时没有案例。</div> : null}
      </section>
    </SiteShell>
  );
}
