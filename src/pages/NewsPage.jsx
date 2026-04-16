import { NewsCard } from "../components/Cards.jsx";
import PageBanner from "../components/PageBanner.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { newsItems, pageBanners } from "../data/siteData.js";

export default function NewsPage() {
  return (
    <SiteShell>
      <PageBanner {...pageBanners.news} />

      <section className="shell page-section page-section--immersive">
        <div className="card-grid is-three">
          {newsItems.map((item, index) => (
            <NewsCard featured={index === 3} item={item} key={item.id} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
