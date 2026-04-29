import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ShowcaseCard } from "../components/Cards.jsx";
import FilterTabs from "../components/FilterTabs.jsx";
import PageBanner from "../components/PageBanner.jsx";
import SimplePagination from "../components/SimplePagination.jsx";
import SiteShell from "../components/SiteShell.jsx";
import { useSiteContent } from "../context/SiteContentContext.jsx";
import {
  buildNavigationMaps,
  fallbackBannerMap,
  fetchPublicContents,
  getPublicContentHref,
  mapPublicContentItem,
  resolveIconComponent
} from "../services/publicApi.js";
import { clampPage, getPageCount, paginateItems } from "../utils/pagination.js";

const PAGE_SIZE = 9;
const VR_CATEGORY_DISPLAY_ORDER = [
  "exhibition-museum",
  "higher-education",
  "scenic",
  "hotel",
  "other"
];

const VR_CATEGORY_LABELS = {
  "higher-education": "高校"
};

export default function VrPanoramaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const current = searchParams.get("category") || "all";
  const rawPage = Number(searchParams.get("page") || "1");
  const { bannerMap, navigationTree } = useSiteContent();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const rootNavigation = navigationTree.find((item) => item.path === "/vr-panorama") || null;
  const categories = useMemo(
    () => {
      const visibleChildren = (rootNavigation?.children || []).filter((item) =>
        VR_CATEGORY_DISPLAY_ORDER.includes(item.slug)
      );

      return visibleChildren
        .slice()
        .sort(
          (left, right) =>
            VR_CATEGORY_DISPLAY_ORDER.indexOf(left.slug) - VR_CATEGORY_DISPLAY_ORDER.indexOf(right.slug)
        )
        .map((item) => ({
          ...item,
          label: VR_CATEGORY_LABELS[item.slug] || item.label,
          icon: resolveIconComponent(item.icon)
        }));
    },
    [rootNavigation]
  );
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
        const nextItems = await fetchPublicContents({
          type: "panorama",
          navigationSlug: current === "all" ? "" : current
        });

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
  }, [current, navigationMaps]);

  useEffect(() => {
    if (rawPage === currentPage) {
      return;
    }

    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    if (currentPage > 1) {
      nextParams.page = String(currentPage);
    }

    setSearchParams(nextParams, { replace: true });
  }, [current, currentPage, rawPage, setSearchParams]);

  function handleCategoryChange(next) {
    setSearchParams(next === "all" ? {} : { category: next }, { replace: true });
  }

  function handlePageChange(nextPage) {
    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    if (nextPage > 1) {
      nextParams.page = String(nextPage);
    }

    setSearchParams(nextParams, { replace: true });
  }

  return (
    <SiteShell>
      <PageBanner {...(bannerMap?.vr || fallbackBannerMap.vr)} />

      <section className="shell page-section page-section--immersive">
        <FilterTabs
          accent="blue"
          current={current}
          items={categories}
          onChange={handleCategoryChange}
        />

        <div className="card-grid is-three">
          {visibleItems.map((item) => (
            <ShowcaseCard
              accent={item.accent}
              badge={item.categorySlug === "higher-education" ? "高校" : item.category}
              description={item.summary || item.description}
              href={item.externalUrl || item.link || getPublicContentHref(item, navigationMaps)}
              icon={item.icon}
              image={item.cover}
              key={item.id}
              mediaFit="contain"
              mediaRatio="16 / 9"
              singleLineDescription
              singleLineTitle
              title={item.title}
            />
          ))}
        </div>

        {!loading && items.length === 0 ? <div className="empty-state">该分类暂时没有内容。</div> : null}
        {!loading && items.length > 0 ? (
          <SimplePagination currentPage={currentPage} onChange={handlePageChange} totalPages={totalPages} />
        ) : null}
      </section>
    </SiteShell>
  );
}
