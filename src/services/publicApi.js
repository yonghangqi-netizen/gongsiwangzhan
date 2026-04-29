import {
  Boxes,
  Building,
  Building2,
  Factory,
  Globe2,
  GraduationCap,
  Landmark,
  Layers3,
  LayoutDashboard,
  Map as MapIcon,
  Newspaper,
  Orbit,
  Users
} from "lucide-react";

const iconRegistry = {
  Boxes,
  Building,
  Building2,
  Factory,
  Globe2,
  GraduationCap,
  Landmark,
  Layers3,
  LayoutDashboard,
  Map: MapIcon,
  Newspaper,
  Orbit,
  Users
};

const fallbackAccentByType = {
  panorama: "blue",
  case: "violet",
  news: "cyan"
};

function normalizeBannerShape(banner, fallback = {}) {
  return {
    kicker: banner?.kicker || fallback.kicker || "",
    title: banner?.title || fallback.title || "",
    subtitle: banner?.subtitle || fallback.subtitle || "",
    image: banner?.imageUrl || banner?.image || fallback.image || "",
    accent: banner?.accent || fallback.accent || "blue"
  };
}

export const fallbackBannerMap = {
  home: normalizeBannerShape({ key: "home", accent: "blue" }, {}),
  vr: normalizeBannerShape({ key: "vr", title: "VR全景", accent: "blue" }, {}),
  twin: normalizeBannerShape({ key: "twin", title: "数字孪生", accent: "violet" }, {}),
  news: normalizeBannerShape({ key: "news", title: "新闻资讯", accent: "cyan" }, {}),
  about: normalizeBannerShape({ key: "about", title: "关于我们", accent: "emerald" }, {})
};

export function createBannerMap(banners = []) {
  const nextMap = { ...fallbackBannerMap };

  for (const banner of banners) {
    const key = banner?.key;

    if (!key) {
      continue;
    }

    nextMap[key] = normalizeBannerShape(banner, nextMap[key]);
  }

  return nextMap;
}

export async function readPublicJson(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`${path} ${response.status}`);
  }

  return response.json();
}

export async function fetchPublicContents(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    params.set(key, String(value));
  });

  const query = params.toString();
  return readPublicJson(`/api/public/contents${query ? `?${query}` : ""}`);
}

export async function fetchPublicContentDetail(id) {
  return readPublicJson(`/api/public/contents/${id}`);
}

export function resolveIconComponent(iconName, fallback = null) {
  if (!iconName) {
    return fallback;
  }

  if (typeof iconName !== "string") {
    return iconName;
  }

  return iconRegistry[iconName] || fallback;
}

export function flattenNavigationTree(items = [], parent = null, root = null) {
  return items.flatMap((item) => {
    const current = {
      ...item,
      parent,
      root: root || item
    };

    return [current].concat(flattenNavigationTree(item.children || [], current, root || item));
  });
}

export function buildNavigationMaps(navigationTree = []) {
  const flat = flattenNavigationTree(navigationTree);

  return {
    flat,
    byId: new Map(flat.map((item) => [Number(item.id), item])),
    byPath: new Map(flat.map((item) => [item.path, item])),
    bySlug: new Map(flat.map((item) => [item.slug, item]))
  };
}

export function formatPublicDate(value, options = {}) {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    ...options
  }).format(new Date(value));
}

export function mapPublicContentItem(item, navigationSource = []) {
  const navigationMaps = Array.isArray(navigationSource)
    ? buildNavigationMaps(navigationSource)
    : navigationSource;
  const navigation = navigationMaps?.byId?.get(Number(item?.navigationId));
  const parentNavigation = navigation?.parent || null;
  const accent = item?.accent || fallbackAccentByType[item?.type] || "blue";
  const defaultIconName =
    item?.type === "news"
      ? "Newspaper"
      : navigation?.icon || parentNavigation?.icon || "Layers3";

  return {
    ...item,
    accent,
    cover: item?.thumbnailUrl || item?.coverUrl || "",
    date: formatPublicDate(item?.publishedAt),
    category: item?.navigationLabel || navigation?.label || parentNavigation?.label || "",
    categorySlug: navigation?.slug || "",
    icon: resolveIconComponent(defaultIconName, Layers3),
    navigation,
    parentNavigation
  };
}

export function getPublicContentHref(item, navigationSource = []) {
  if (!item) {
    return "/";
  }

  if (item.type === "case") {
    return `/digital-twin/${item.id}`;
  }

  if (item.type === "news") {
    return `/news/${item.id}`;
  }

  if (item.externalUrl) {
    return item.externalUrl;
  }

  const navigationMaps = Array.isArray(navigationSource)
    ? buildNavigationMaps(navigationSource)
    : navigationSource;
  const navigation = navigationMaps?.byId?.get(Number(item.navigationId));
  const parentNavigation = navigation?.parent || null;

  if (navigation?.path) {
    return navigation.path;
  }

  if (parentNavigation?.path && navigation?.slug) {
    return `${parentNavigation.path}?category=${navigation.slug}`;
  }

  return "/vr-panorama";
}
