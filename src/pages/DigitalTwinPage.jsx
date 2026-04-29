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
  mapPublicContentItem,
  resolveIconComponent
} from "../services/publicApi.js";
import { clampPage, getPageCount, paginateItems } from "../utils/pagination.js";

const PAGE_SIZE = 9;

export default function DigitalTwinPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const current = searchParams.get("category") || "all";
  const currentSecondary = searchParams.get("sub") || "all";
  const rawPage = Number(searchParams.get("page") || "1");
  const { bannerMap, navigationTree } = useSiteContent();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const rootNavigation = navigationTree.find((item) => item.path === "/digital-twin") || null;
  const projectLabel = rootNavigation?.label || "项目案例";
  const categories = useMemo(
    () =>
      (rootNavigation?.children || []).map((item) => ({
        ...item,
        icon: resolveIconComponent(item.icon)
      })),
    [rootNavigation]
  );
  const navigationMaps = useMemo(() => buildNavigationMaps(navigationTree), [navigationTree]);

  const secondaryOptions = useMemo(() => {
    if (current === "all") {
      return [];
    }

    const counter = new Map();

    items.forEach((item) => {
      const secondary = item.tags?.[0];
      if (!secondary) {
        return;
      }

      counter.set(secondary, (counter.get(secondary) || 0) + 1);
    });

    return [...counter.entries()]
      .sort((left, right) => {
        if (right[1] !== left[1]) {
          return right[1] - left[1];
        }

        return left[0].localeCompare(right[0], "zh-CN");
      })
      .map(([secondary]) => secondary)
      .slice(0, 12);
  }, [current, items]);

  const filteredItems = useMemo(() => {
    if (currentSecondary === "all") {
      return items;
    }

    return items.filter((item) => item.tags?.[0] === currentSecondary);
  }, [currentSecondary, items]);

  const totalPages = useMemo(() => getPageCount(filteredItems.length, PAGE_SIZE), [filteredItems.length]);
  const currentPage = useMemo(() => clampPage(rawPage, totalPages), [rawPage, totalPages]);
  const visibleItems = useMemo(
    () => paginateItems(filteredItems, currentPage, PAGE_SIZE),
    [currentPage, filteredItems]
  );

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);

      try {
        const nextItems = await fetchPublicContents({
          type: "case",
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
    if (currentSecondary === "all" || secondaryOptions.includes(currentSecondary)) {
      return;
    }

    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    setSearchParams(nextParams, { replace: true });
  }, [current, currentSecondary, secondaryOptions, setSearchParams]);

  useEffect(() => {
    if (rawPage === currentPage) {
      return;
    }

    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    if (currentSecondary !== "all") {
      nextParams.sub = currentSecondary;
    }

    if (currentPage > 1) {
      nextParams.page = String(currentPage);
    }

    setSearchParams(nextParams, { replace: true });
  }, [current, currentPage, currentSecondary, rawPage, setSearchParams]);

  function handleCategoryChange(nextCategory) {
    const nextParams = {};

    if (nextCategory !== "all") {
      nextParams.category = nextCategory;
    }

    setSearchParams(nextParams, { replace: true });
  }

  function handleSecondaryChange(nextSecondary) {
    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    if (nextSecondary !== "all") {
      nextParams.sub = nextSecondary;
    }

    setSearchParams(nextParams, { replace: true });
  }

  function handlePageChange(nextPage) {
    const nextParams = {};

    if (current !== "all") {
      nextParams.category = current;
    }

    if (currentSecondary !== "all") {
      nextParams.sub = currentSecondary;
    }

    if (nextPage > 1) {
      nextParams.page = String(nextPage);
    }

    setSearchParams(nextParams, { replace: true });
  }

  return (
    <SiteShell>
      <PageBanner {...(bannerMap?.twin || fallbackBannerMap.twin)} />

      <section className="shell page-section page-section--immersive">
        <FilterTabs
          accent="violet"
          current={current}
          items={categories}
          onChange={handleCategoryChange}
        />

        {current !== "all" && secondaryOptions.length ? (
          <div className="case-tag-filter">
            <button
              className={`case-tag ${currentSecondary === "all" ? "is-active" : ""}`}
              onClick={() => handleSecondaryChange("all")}
              type="button"
            >
              全部分类
            </button>
            {secondaryOptions.map((secondary) => (
              <button
                className={`case-tag ${currentSecondary === secondary ? "is-active" : ""}`}
                key={secondary}
                onClick={() => handleSecondaryChange(secondary)}
                type="button"
              >
                {secondary}
              </button>
            ))}
          </div>
        ) : null}

        <div className="card-grid is-three">
          {visibleItems.map((item) => (
            <ShowcaseCard
              accent={item.accent}
              badge={item.category}
              description={item.summary || item.description}
              icon={item.icon}
              image={item.cover}
              key={item.id}
              mediaFit="contain"
              mediaRatio="16 / 9"
              tags={item.tags}
              title={item.title}
              to={`/digital-twin/${item.id}`}
            />
          ))}
        </div>

        {!loading && filteredItems.length === 0 ? (
          <div className="empty-state">当前筛选下暂无{projectLabel}内容。</div>
        ) : null}
        {!loading && filteredItems.length > 0 ? (
          <SimplePagination currentPage={currentPage} onChange={handlePageChange} totalPages={totalPages} />
        ) : null}
      </section>
    </SiteShell>
  );
}
