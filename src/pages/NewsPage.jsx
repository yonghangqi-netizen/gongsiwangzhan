import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { NewsCard } from "../components/Cards.jsx";
import PageBanner from "../components/PageBanner.jsx";
import SimplePagination from "../components/SimplePagination.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { useSiteContent } from "../context/SiteContentContext.jsx";
import {
  buildNavigationMaps,
  fallbackBannerMap,
  fetchPublicContents,
  mapPublicContentItem
} from "../services/publicApi.js";
import { clampPage, getPageCount, paginateItems } from "../utils/pagination.js";

const PAGE_SIZE = 9;

export default function NewsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawPage = Number(searchParams.get("page") || "1");
  const { bannerMap, navigationTree } = useSiteContent();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigationMaps = useMemo(() => buildNavigationMaps(navigationTree), [navigationTree]);
  const totalPages = useMemo(() => getPageCount(items.length, PAGE_SIZE), [items.length]);
  const currentPage = useMemo(() => clampPage(rawPage, totalPages), [rawPage, totalPages]);
  const visibleItems = useMemo(
    () => paginateItems(items, currentPage, PAGE_SIZE),
    [currentPage, items]
  );

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);

      try {
        const nextItems = await fetchPublicContents({ type: "news" });

        if (!active) {
          return;
        }

        setItems(nextItems.map((item) => mapPublicContentItem(item, navigationMaps)));
      } catch {
        if (!active) {
          return;
        }

        setItems([]);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [navigationMaps]);

  useEffect(() => {
    if (rawPage === currentPage) {
      return;
    }

    setSearchParams(currentPage > 1 ? { page: String(currentPage) } : {}, { replace: true });
  }, [currentPage, rawPage, setSearchParams]);

  function handlePageChange(nextPage) {
    setSearchParams(nextPage > 1 ? { page: String(nextPage) } : {}, { replace: true });
  }

  return (
    <SiteShell>
      <PageBanner {...(bannerMap?.news || fallbackBannerMap.news)} />

      <section className="shell page-section page-section--immersive">
        <div className="card-grid is-three">
          {visibleItems.map((item, index) => (
            <NewsCard featured={index === 3} item={item} key={item.id} />
          ))}
        </div>
        {!loading && !items.length ? <div className="empty-state">暂无新闻资讯内容。</div> : null}
        {!loading && items.length > 0 ? (
          <SimplePagination currentPage={currentPage} onChange={handlePageChange} totalPages={totalPages} />
        ) : null}
      </section>
    </SiteShell>
  );
}
