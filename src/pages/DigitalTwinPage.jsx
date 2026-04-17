import { useSearchParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import FilterTabs from "../components/FilterTabs.jsx";
import PageBanner from "../components/PageBanner.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { cardActions, navigation, pageBanners, twinCases } from "../data/siteData.js";

export default function DigitalTwinPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const current = searchParams.get("category") || "all";
  const categories = navigation.find((item) => item.path === "/digital-twin").children;
  const cases =
    current === "all" ? twinCases : twinCases.filter((item) => item.categorySlug === current);

  return (
    <SiteShell>
      <PageBanner {...pageBanners.twin} />

      <section className="shell page-section page-section--immersive">
        <FilterTabs
          accent="violet"
          current={current}
          items={categories}
          onChange={(next) =>
            setSearchParams(next === "all" ? {} : { category: next }, { replace: true })
          }
        />

        <div className="card-grid is-three">
          {cases.map((item) => (
            <ShowcaseCard
              action={cardActions.twin}
              accent={item.accent}
              badge={item.category}
              description={item.description}
              icon={item.icon}
              image={item.cover}
              key={item.id}
              tags={item.tags}
              title={item.title}
              to={`/digital-twin/${item.id}`}
            />
          ))}
        </div>

        {cases.length === 0 ? <div className="empty-state">该分类暂时没有案例。</div> : null}
      </section>
    </SiteShell>
  );
}
