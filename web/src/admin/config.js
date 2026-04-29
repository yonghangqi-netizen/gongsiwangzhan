import {
  IconArticle,
  IconLayoutDashboard,
  IconPhoto,
  IconSettings,
  IconSitemap,
  IconTemplate
} from "@tabler/icons-react";

export const adminNavItems = [
  {
    to: "/admin/dashboard",
    label: "仪表盘",
    description: "查看内容总览、更新动态和存储状态",
    icon: IconLayoutDashboard
  },
  {
    to: "/admin/navigation",
    label: "导航管理",
    description: "维护主导航、子导航和前台入口结构",
    icon: IconSitemap
  },
  {
    to: "/admin/templates",
    label: "模板管理",
    description: "管理全景模板、案例模板和详情模板",
    icon: IconTemplate
  },
  {
    to: "/admin/banners",
    label: "Banner 管理",
    description: "统一维护各页面 Banner 图片、文案和主题色",
    icon: IconPhoto
  },
  {
    to: "/admin/content",
    label: "内容管理",
    description: "管理案例、全景、新闻以及首页推荐内容",
    icon: IconArticle
  },
  {
    to: "/admin/settings",
    label: "站点设置",
    description: "维护 LOGO、公司名称、关于我们、联系方式与 SEO",
    icon: IconSettings
  }
];

export const navKindLabels = {
  page: "页面",
  section: "栏目",
  child: "子导航"
};

export const templateTypeLabels = {
  page: "页面",
  panorama: "全景",
  case: "案例",
  news: "资讯",
  detail: "详情"
};

export const contentTypeLabels = {
  page: "页面",
  panorama: "全景",
  case: "案例",
  news: "资讯"
};

export const statusLabels = {
  draft: "草稿",
  published: "已发布"
};

export const homeSectionLabels = {
  "": "不推荐到首页",
  vr: "首页 / VR 全景",
  twin: "首页 / 数字孪生",
  news: "首页 / 新闻资讯"
};

export const accentOptions = [
  { value: "blue", label: "科技蓝", color: "blue", swatch: "#2563eb" },
  { value: "violet", label: "孪生紫", color: "violet", swatch: "#7c3aed" },
  { value: "cyan", label: "沉浸青", color: "cyan", swatch: "#0891b2" },
  { value: "emerald", label: "生态绿", color: "teal", swatch: "#059669" },
  { value: "amber", label: "暖光金", color: "orange", swatch: "#d97706" }
];

export function getAccentMeta(value) {
  return accentOptions.find((item) => item.value === value) || accentOptions[0];
}

export function getStatusColor(status) {
  return status === "published" ? "teal" : "gray";
}

export function getLabel(map, value, fallback = "未设置") {
  return map[value] || fallback;
}

export function formatDateTime(value) {
  if (!value) {
    return "未更新";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function summarizeHtml(html = "") {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
