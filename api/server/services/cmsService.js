import path from "node:path";
import { db } from "../db/database.js";
import { defaultSiteSettings } from "../data/siteSettingsSeed.js";
import { nowIso } from "../utils/time.js";

function toBoolean(value) {
  return Boolean(Number(value));
}

function parseTags(value) {
  try {
    return JSON.parse(value || "[]");
  } catch {
    return [];
  }
}

function parseJson(value, fallback = []) {
  try {
    const parsed = JSON.parse(value || "null");
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function sanitizeKeyValueItems(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      label: String(item?.label || "").trim(),
      value: String(item?.value || "").trim()
    }))
    .filter((item) => item.label && item.value);
}

function sanitizeStrengthItems(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      title: String(item?.title || "").trim(),
      description: String(item?.description || "").trim()
    }))
    .filter((item) => item.title);
}

function sanitizeTeamItems(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      name: String(item?.name || "").trim(),
      role: String(item?.role || "").trim(),
      avatar: String(item?.avatar || "").trim(),
      description: String(item?.description || "").trim()
    }))
    .filter((item) => item.name);
}

function sanitizeStringList(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.map((item) => String(item || "").trim()).filter(Boolean);
}

function extractFirstImageUrl(html = "") {
  const match = String(html).match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
  return match?.[1]?.trim() || "";
}

function getDefaultAccentByType(type) {
  return (
    {
      panorama: "blue",
      case: "violet",
      news: "cyan"
    }[type] || "blue"
  );
}

const accentByNavigationSlug = {
  "vr-panorama": "blue",
  scenic: "cyan",
  realestate: "blue",
  exhibition: "violet",
  campus: "emerald",
  enterprise: "blue",
  other: "cyan",
  "exhibition-museum": "violet",
  "primary-education": "emerald",
  hotel: "amber",
  "higher-education": "blue",
  "digital-twin": "violet",
  "digital-twin-case": "violet",
  "virtual-simulation": "blue",
  "ar-mr-interaction": "cyan",
  "immersive-display": "amber",
  factory: "violet",
  city: "cyan",
  park: "emerald",
  building: "amber",
  news: "cyan"
};

const homeSectionByType = {
  panorama: "vr",
  case: "twin",
  news: "news"
};

const homeSectionByNavigationSlug = {
  "vr-panorama": "vr",
  "digital-twin": "twin",
  news: "news"
};

function resolveNavigationContext(navigationId) {
  if (!navigationId) {
    return {
      selected: null,
      root: null
    };
  }

  const flat = listNavigationFlat();
  const byId = new Map(flat.map((item) => [Number(item.id), item]));
  const selected = byId.get(Number(navigationId)) || null;

  if (!selected) {
    return {
      selected: null,
      root: null
    };
  }

  let root = selected;

  while (root?.parentId && byId.has(Number(root.parentId))) {
    root = byId.get(Number(root.parentId));
  }

  return {
    selected,
    root
  };
}

function getRecommendedAccentByContent(type, navigationId) {
  const { selected, root } = resolveNavigationContext(navigationId);

  return (
    accentByNavigationSlug[selected?.slug] ||
    accentByNavigationSlug[root?.slug] ||
    getDefaultAccentByType(selected?.contentType || type) ||
    "blue"
  );
}

function getRecommendedHomeSectionByContent(type, navigationId) {
  const { selected, root } = resolveNavigationContext(navigationId);

  return (
    homeSectionByNavigationSlug[selected?.slug] ||
    homeSectionByNavigationSlug[root?.slug] ||
    homeSectionByType[selected?.contentType] ||
    homeSectionByType[type] ||
    ""
  );
}

function getAutomaticContentTemplateCode(type) {
  return type === "panorama" ? "panorama-list" : "article-detail";
}

function mapContent(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    type: row.type,
    navigationId: row.navigation_id,
    navigationLabel: row.navigation_label,
    parentNavigationLabel: row.parent_navigation_label,
    templateCode: row.template_code,
    title: row.title,
    subtitle: row.subtitle,
    summary: row.summary,
    bodyHtml: row.body_html,
    coverUrl: row.cover_url,
    thumbnailUrl: row.thumbnail_url,
    externalUrl: row.external_url,
    tags: parseTags(row.tags_json),
    status: row.status,
    accent: row.accent,
    isPinned: toBoolean(row.is_pinned),
    isRecommended: toBoolean(row.is_recommended),
    homeSection: row.home_section,
    sortOrder: row.sort_order,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapNavigation(row) {
  return {
    id: row.id,
    parentId: row.parent_id,
    label: row.label,
    slug: row.slug,
    path: row.path,
    navKind: row.nav_kind,
    contentType: row.content_type,
    templateCode: row.template_code,
    icon: row.icon,
    sortOrder: row.sort_order,
    isVisible: toBoolean(row.is_visible),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapTemplate(row) {
  return {
    id: row.id,
    name: row.name,
    code: row.code,
    type: row.type,
    description: row.description,
    supportsDetail: toBoolean(row.supports_detail),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapBanner(row) {
  return {
    id: row.id,
    key: row.banner_key,
    kicker: row.kicker,
    title: row.title,
    subtitle: row.subtitle,
    imageUrl: row.image_url,
    accent: row.accent,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapSiteSettings(row) {
  if (!row) {
    return {
      ...defaultSiteSettings,
      contacts: [
        { label: "电话", value: defaultSiteSettings.contactPhone, type: "phone" },
        { label: "邮箱", value: defaultSiteSettings.contactEmail, type: "email" },
        { label: "地址", value: defaultSiteSettings.contactAddress, type: "address" },
        { label: "微信", value: defaultSiteSettings.contactWeChat, type: "wechat" }
      ].filter((item) => item.value)
    };
  }

  const aboutStats = sanitizeKeyValueItems(parseJson(row.about_stats_json, []));
  const aboutStrengths = sanitizeStrengthItems(parseJson(row.about_strengths_json, []));
  const aboutTeam = sanitizeTeamItems(parseJson(row.about_team_json, []));
  const quickFacts = sanitizeKeyValueItems(parseJson(row.quick_facts_json, []));
  const footerServices = sanitizeStringList(parseJson(row.footer_services_json, []));

  return {
    siteName: row.site_name,
    companyName: row.company_name,
    logoUrl: row.logo_url,
    siteDescription: row.site_description,
    footerText: row.footer_text,
    copyrightText: row.copyright_text,
    icpText: row.icp_text,
    contactPhone: row.contact_phone,
    contactEmail: row.contact_email,
    contactAddress: row.contact_address,
    contactPerson: row.contact_person,
    contactWeChat: row.contact_wechat,
    contactHours: row.contact_hours,
    seoTitle: row.seo_title,
    seoKeywords: row.seo_keywords,
    seoDescription: row.seo_description,
    aboutKicker: row.about_kicker,
    aboutTitle: row.about_title,
    aboutIntro: row.about_intro,
    aboutStats,
    aboutStrengths,
    aboutTeam,
    quickFacts,
    footerServices,
    contacts: [
      { label: "电话", value: row.contact_phone, type: "phone" },
      { label: "邮箱", value: row.contact_email, type: "email" },
      { label: "地址", value: row.contact_address, type: "address" },
      { label: "微信", value: row.contact_wechat, type: "wechat" }
    ].filter((item) => item.value),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function getUserByUsername(username) {
  return db.prepare("SELECT * FROM users WHERE username = ?").get(username);
}

export function getUserById(id) {
  const row = db
    .prepare("SELECT id, username, name, role, created_at, updated_at FROM users WHERE id = ?")
    .get(id);

  return row
    ? {
        id: row.id,
        username: row.username,
        name: row.name,
        role: row.role,
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }
    : null;
}

export function getDashboardData() {
  const summary = {
    contentTotal: db.prepare("SELECT COUNT(*) AS total FROM contents").get().total,
    publishedTotal: db.prepare("SELECT COUNT(*) AS total FROM contents WHERE status = 'published'").get().total,
    recommendedTotal: db.prepare("SELECT COUNT(*) AS total FROM contents WHERE is_recommended = 1").get().total,
    pinnedTotal: db.prepare("SELECT COUNT(*) AS total FROM contents WHERE is_pinned = 1").get().total,
    navigationTotal: db.prepare("SELECT COUNT(*) AS total FROM navigations").get().total,
    templateTotal: db.prepare("SELECT COUNT(*) AS total FROM templates").get().total
  };

  const byType = db
    .prepare(`
      SELECT type, COUNT(*) AS total
      FROM contents
      GROUP BY type
      ORDER BY total DESC
    `)
    .all();

  const recentContents = db
    .prepare(`
      SELECT c.*, n.label AS navigation_label, p.label AS parent_navigation_label
      FROM contents c
      LEFT JOIN navigations n ON n.id = c.navigation_id
      LEFT JOIN navigations p ON p.id = n.parent_id
      ORDER BY datetime(c.updated_at) DESC
      LIMIT 6
    `)
    .all()
    .map(mapContent);

  return {
    summary,
    byType,
    recentContents
  };
}

export function listTemplates() {
  return db.prepare("SELECT * FROM templates ORDER BY type, name").all().map(mapTemplate);
}

export function getTemplateById(id) {
  const row = db.prepare("SELECT * FROM templates WHERE id = ?").get(id);
  return row ? mapTemplate(row) : null;
}

export function saveTemplate(payload) {
  const now = nowIso();
  const data = {
    name: payload.name,
    code: payload.code,
    type: payload.type,
    description: payload.description || "",
    supportsDetail: payload.supportsDetail ? 1 : 0,
    status: payload.status || "draft"
  };

  if (payload.id) {
    db.prepare(`
      UPDATE templates
      SET name = @name,
          code = @code,
          type = @type,
          description = @description,
          supports_detail = @supportsDetail,
          status = @status,
          updated_at = @updatedAt
      WHERE id = @id
    `).run({
      ...data,
      id: payload.id,
      updatedAt: now
    });

    return getTemplateById(payload.id);
  }

  const result = db.prepare(`
    INSERT INTO templates (name, code, type, description, supports_detail, status, created_at, updated_at)
    VALUES (@name, @code, @type, @description, @supportsDetail, @status, @createdAt, @updatedAt)
  `).run({
    ...data,
    createdAt: now,
    updatedAt: now
  });

  return getTemplateById(Number(result.lastInsertRowid));
}

export function deleteTemplate(id) {
  db.prepare("DELETE FROM templates WHERE id = ?").run(id);
}

export function listNavigationFlat() {
  return db.prepare("SELECT * FROM navigations ORDER BY sort_order, id").all().map(mapNavigation);
}

export function listNavigationTree() {
  const rows = listNavigationFlat();
  const byId = new Map(rows.map((item) => [item.id, { ...item, children: [] }]));
  const roots = [];

  for (const item of byId.values()) {
    if (item.parentId && byId.has(item.parentId)) {
      byId.get(item.parentId).children.push(item);
    } else {
      roots.push(item);
    }
  }

  return roots;
}

export function saveNavigation(payload) {
  const now = nowIso();
  const data = {
    parentId: payload.parentId || null,
    label: payload.label,
    slug: payload.slug,
    path: payload.path,
    navKind: payload.navKind || "page",
    contentType: payload.contentType || "page",
    templateCode: payload.templateCode || "",
    icon: payload.icon || "",
    sortOrder: Number(payload.sortOrder || 0),
    isVisible: payload.isVisible ? 1 : 0
  };

  if (payload.id) {
    db.prepare(`
      UPDATE navigations
      SET parent_id = @parentId,
          label = @label,
          slug = @slug,
          path = @path,
          nav_kind = @navKind,
          content_type = @contentType,
          template_code = @templateCode,
          icon = @icon,
          sort_order = @sortOrder,
          is_visible = @isVisible,
          updated_at = @updatedAt
      WHERE id = @id
    `).run({
      ...data,
      id: payload.id,
      updatedAt: now
    });
  } else {
    db.prepare(`
      INSERT INTO navigations (
        parent_id, label, slug, path, nav_kind, content_type, template_code,
        icon, sort_order, is_visible, created_at, updated_at
      )
      VALUES (
        @parentId, @label, @slug, @path, @navKind, @contentType, @templateCode,
        @icon, @sortOrder, @isVisible, @createdAt, @updatedAt
      )
    `).run({
      ...data,
      createdAt: now,
      updatedAt: now
    });
  }

  return listNavigationTree();
}

export function deleteNavigation(id) {
  const collectChildren = db.prepare("SELECT id FROM navigations WHERE parent_id = ?");
  const removeById = db.prepare("DELETE FROM navigations WHERE id = ?");

  const transaction = db.transaction((rootId) => {
    const queue = [rootId];
    const ids = [];

    while (queue.length) {
      const currentId = queue.shift();
      ids.push(currentId);

      const children = collectChildren.all(currentId).map((item) => item.id);
      queue.push(...children);
    }

    ids
      .slice()
      .reverse()
      .forEach((targetId) => removeById.run(targetId));
  });

  transaction(id);
}

export function listBanners() {
  return db.prepare("SELECT * FROM banners ORDER BY id").all().map(mapBanner);
}

export function saveBanner(bannerKey, payload) {
  const now = nowIso();

  db.prepare(`
    UPDATE banners
    SET kicker = @kicker,
        title = @title,
        subtitle = @subtitle,
        image_url = @imageUrl,
        accent = @accent,
        updated_at = @updatedAt
    WHERE banner_key = @bannerKey
  `).run({
    bannerKey,
    kicker: payload.kicker || "",
    title: payload.title,
    subtitle: payload.subtitle || "",
    imageUrl: payload.imageUrl || "",
    accent: payload.accent || "blue",
    updatedAt: now
  });

  const row = db.prepare("SELECT * FROM banners WHERE banner_key = ?").get(bannerKey);
  return mapBanner(row);
}

export function listContents(filters = {}) {
  const where = [];
  const params = {};

  if (filters.type) {
    where.push("c.type = @type");
    params.type = filters.type;
  }

  if (filters.navigationId) {
    where.push("c.navigation_id = @navigationId");
    params.navigationId = Number(filters.navigationId);
  }

  if (filters.navigationSlug) {
    where.push("n.slug = @navigationSlug");
    params.navigationSlug = filters.navigationSlug;
  }

  if (filters.homeSection) {
    where.push("c.home_section = @homeSection");
    params.homeSection = filters.homeSection;
  }

  if (filters.recommendedOnly) {
    where.push("c.is_recommended = 1");
  }

  if (filters.status) {
    where.push("c.status = @status");
    params.status = filters.status;
  }

  const sql = `
    SELECT c.*, n.label AS navigation_label, p.label AS parent_navigation_label
    FROM contents c
    LEFT JOIN navigations n ON n.id = c.navigation_id
    LEFT JOIN navigations p ON p.id = n.parent_id
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY c.sort_order ASC, datetime(c.updated_at) DESC
  `;

  return db.prepare(sql).all(params).map(mapContent);
}

export function getContentById(id) {
  const row = db.prepare(`
    SELECT c.*, n.label AS navigation_label, p.label AS parent_navigation_label
    FROM contents c
    LEFT JOIN navigations n ON n.id = c.navigation_id
    LEFT JOIN navigations p ON p.id = n.parent_id
    WHERE c.id = ?
  `).get(id);

  return mapContent(row);
}

export function saveContent(payload) {
  const now = nowIso();
  const normalizedBodyHtml = payload.bodyHtml || "";
  const normalizedCoverUrl =
    String(payload.coverUrl || payload.thumbnailUrl || "").trim() ||
    extractFirstImageUrl(normalizedBodyHtml);
  const recommendedAccent = getRecommendedAccentByContent(payload.type, payload.navigationId);
  const recommendedHomeSection = payload.isRecommended
    ? getRecommendedHomeSectionByContent(payload.type, payload.navigationId)
    : "";
  const data = {
    type: payload.type,
    navigationId: Number(payload.navigationId),
    templateCode: getAutomaticContentTemplateCode(payload.type),
    title: payload.title,
    subtitle: payload.subtitle || "",
    summary: payload.summary || "",
    bodyHtml: normalizedBodyHtml,
    coverUrl: normalizedCoverUrl,
    thumbnailUrl: normalizedCoverUrl,
    externalUrl: payload.externalUrl || "",
    tagsJson: JSON.stringify(payload.tags || []),
    status: payload.status || "draft",
    accent: recommendedAccent,
    isPinned: payload.isPinned ? 1 : 0,
    isRecommended: payload.isRecommended ? 1 : 0,
    homeSection: recommendedHomeSection,
    sortOrder: Number(payload.sortOrder || 0),
    publishedAt: payload.publishedAt || now
  };

  if (payload.id) {
    db.prepare(`
      UPDATE contents
      SET type = @type,
          navigation_id = @navigationId,
          template_code = @templateCode,
          title = @title,
          subtitle = @subtitle,
          summary = @summary,
          body_html = @bodyHtml,
          cover_url = @coverUrl,
          thumbnail_url = @thumbnailUrl,
          external_url = @externalUrl,
          tags_json = @tagsJson,
          status = @status,
          accent = @accent,
          is_pinned = @isPinned,
          is_recommended = @isRecommended,
          home_section = @homeSection,
          sort_order = @sortOrder,
          published_at = @publishedAt,
          updated_at = @updatedAt
      WHERE id = @id
    `).run({
      ...data,
      id: payload.id,
      updatedAt: now
    });

    return getContentById(payload.id);
  }

  const result = db.prepare(`
    INSERT INTO contents (
      type, navigation_id, template_code, title, subtitle, summary, body_html, cover_url,
      thumbnail_url, external_url, tags_json, status, accent, is_pinned, is_recommended,
      home_section, sort_order, published_at, created_at, updated_at
    )
    VALUES (
      @type, @navigationId, @templateCode, @title, @subtitle, @summary, @bodyHtml, @coverUrl,
      @thumbnailUrl, @externalUrl, @tagsJson, @status, @accent, @isPinned, @isRecommended,
      @homeSection, @sortOrder, @publishedAt, @createdAt, @updatedAt
    )
  `).run({
    ...data,
    createdAt: now,
    updatedAt: now
  });

  return getContentById(Number(result.lastInsertRowid));
}

export function deleteContent(id) {
  db.prepare("DELETE FROM contents WHERE id = ?").run(id);
}

export function listMedia() {
  return db.prepare("SELECT * FROM media ORDER BY id DESC").all();
}

export function createMediaRecord({ title, fileName, url, mimeType, kind = "image" }) {
  const now = nowIso();
  const result = db.prepare(`
    INSERT INTO media (title, file_name, url, mime_type, kind, created_at)
    VALUES (@title, @fileName, @url, @mimeType, @kind, @createdAt)
  `).run({
    title,
    fileName,
    url,
    mimeType,
    kind,
    createdAt: now
  });

  return db.prepare("SELECT * FROM media WHERE id = ?").get(Number(result.lastInsertRowid));
}

export function getSiteSettings() {
  const row = db.prepare("SELECT * FROM site_settings WHERE id = 1").get();
  return mapSiteSettings(row);
}

export function saveSiteSettings(payload = {}) {
  const current = getSiteSettings();
  const now = nowIso();
  const next = {
    ...current,
    ...payload,
    aboutStats: payload.aboutStats ? sanitizeKeyValueItems(payload.aboutStats) : current.aboutStats,
    aboutStrengths: payload.aboutStrengths
      ? sanitizeStrengthItems(payload.aboutStrengths)
      : current.aboutStrengths,
    aboutTeam: payload.aboutTeam ? sanitizeTeamItems(payload.aboutTeam) : current.aboutTeam,
    quickFacts: payload.quickFacts ? sanitizeKeyValueItems(payload.quickFacts) : current.quickFacts,
    footerServices: payload.footerServices
      ? sanitizeStringList(payload.footerServices)
      : current.footerServices
  };

  db.prepare(`
    INSERT INTO site_settings (
      id,
      site_name,
      company_name,
      logo_url,
      site_description,
      footer_text,
      copyright_text,
      icp_text,
      contact_phone,
      contact_email,
      contact_address,
      contact_person,
      contact_wechat,
      contact_hours,
      seo_title,
      seo_keywords,
      seo_description,
      about_kicker,
      about_title,
      about_intro,
      about_stats_json,
      about_strengths_json,
      about_team_json,
      quick_facts_json,
      footer_services_json,
      created_at,
      updated_at
    )
    VALUES (
      1,
      @siteName,
      @companyName,
      @logoUrl,
      @siteDescription,
      @footerText,
      @copyrightText,
      @icpText,
      @contactPhone,
      @contactEmail,
      @contactAddress,
      @contactPerson,
      @contactWeChat,
      @contactHours,
      @seoTitle,
      @seoKeywords,
      @seoDescription,
      @aboutKicker,
      @aboutTitle,
      @aboutIntro,
      @aboutStatsJson,
      @aboutStrengthsJson,
      @aboutTeamJson,
      @quickFactsJson,
      @footerServicesJson,
      @createdAt,
      @updatedAt
    )
    ON CONFLICT(id) DO UPDATE SET
      site_name = excluded.site_name,
      company_name = excluded.company_name,
      logo_url = excluded.logo_url,
      site_description = excluded.site_description,
      footer_text = excluded.footer_text,
      copyright_text = excluded.copyright_text,
      icp_text = excluded.icp_text,
      contact_phone = excluded.contact_phone,
      contact_email = excluded.contact_email,
      contact_address = excluded.contact_address,
      contact_person = excluded.contact_person,
      contact_wechat = excluded.contact_wechat,
      contact_hours = excluded.contact_hours,
      seo_title = excluded.seo_title,
      seo_keywords = excluded.seo_keywords,
      seo_description = excluded.seo_description,
      about_kicker = excluded.about_kicker,
      about_title = excluded.about_title,
      about_intro = excluded.about_intro,
      about_stats_json = excluded.about_stats_json,
      about_strengths_json = excluded.about_strengths_json,
      about_team_json = excluded.about_team_json,
      quick_facts_json = excluded.quick_facts_json,
      footer_services_json = excluded.footer_services_json,
      updated_at = excluded.updated_at
  `).run({
    ...next,
    aboutStatsJson: JSON.stringify(next.aboutStats),
    aboutStrengthsJson: JSON.stringify(next.aboutStrengths),
    aboutTeamJson: JSON.stringify(next.aboutTeam),
    quickFactsJson: JSON.stringify(next.quickFacts),
    footerServicesJson: JSON.stringify(next.footerServices),
    createdAt: current.createdAt || now,
    updatedAt: now
  });

  return getSiteSettings();
}

export function getAdminBootstrap() {
  return {
    navigationTree: listNavigationTree(),
    navigationFlat: listNavigationFlat(),
    templates: listTemplates(),
    banners: listBanners(),
    media: listMedia().slice(0, 24)
  };
}

export function getPublicNavigationTree() {
  return listNavigationTree().filter((item) => item.isVisible);
}

export function getHomePayload() {
  return {
    banners: listBanners(),
    sections: {
      vr: listContents({ homeSection: "vr", recommendedOnly: true, status: "published" }).slice(0, 3),
      twin: listContents({ homeSection: "twin", recommendedOnly: true, status: "published" }).slice(0, 3),
      news: listContents({ homeSection: "news", recommendedOnly: true, status: "published" }).slice(0, 3)
    }
  };
}

export function getPublicContentList(filters = {}) {
  return listContents(filters).filter((item) => item.status === "published");
}

export function getPublicContentDetail(id) {
  const content = getContentById(id);
  return content && content.status === "published" ? content : null;
}

export function getStorageInfo() {
  return {
    databaseFile: path.join("api", "tmp", "site-admin.sqlite")
  };
}
