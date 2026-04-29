import {
  demoAdminUser,
  demoBannerSources,
  demoContents,
  demoNavigations,
  demoTemplates
} from "../data/demoSeed.js";
import { ensureDemoBanners } from "../services/assetService.js";
import { hashPassword } from "../utils/security.js";
import { nowIso } from "../utils/time.js";

export async function seedDatabase(db) {
  const now = nowIso();
  const bannerMap = await ensureDemoBanners(demoBannerSources);

  const insertTemplate = db.prepare(`
    INSERT INTO templates (name, code, type, description, supports_detail, status, created_at, updated_at)
    VALUES (@name, @code, @type, @description, @supportsDetail, @status, @createdAt, @updatedAt)
  `);

  const insertNavigation = db.prepare(`
    INSERT INTO navigations (
      parent_id, label, slug, path, nav_kind, content_type, template_code,
      icon, sort_order, is_visible, created_at, updated_at
    )
    VALUES (
      @parentId, @label, @slug, @path, @navKind, @contentType, @templateCode,
      @icon, @sortOrder, 1, @createdAt, @updatedAt
    )
  `);

  const insertBanner = db.prepare(`
    INSERT INTO banners (banner_key, kicker, title, subtitle, image_url, accent, created_at, updated_at)
    VALUES (@bannerKey, @kicker, @title, @subtitle, @imageUrl, @accent, @createdAt, @updatedAt)
  `);

  const insertContent = db.prepare(`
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
  `);

  const transaction = db.transaction(() => {
    db.prepare(`
      INSERT INTO users (username, password_hash, name, role, created_at, updated_at)
      VALUES (@username, @passwordHash, @name, @role, @createdAt, @updatedAt)
    `).run({
      username: demoAdminUser.username,
      passwordHash: hashPassword(demoAdminUser.password),
      name: demoAdminUser.name,
      role: demoAdminUser.role,
      createdAt: now,
      updatedAt: now
    });

    for (const template of demoTemplates) {
      insertTemplate.run({
        ...template,
        createdAt: now,
        updatedAt: now
      });
    }

    const navigationIdBySlug = new Map();

    for (const navigation of demoNavigations.filter((item) => !item.parentSlug)) {
      const result = insertNavigation.run({
        ...navigation,
        parentId: null,
        createdAt: now,
        updatedAt: now
      });

      navigationIdBySlug.set(navigation.slug, Number(result.lastInsertRowid));
    }

    for (const navigation of demoNavigations.filter((item) => item.parentSlug)) {
      const result = insertNavigation.run({
        ...navigation,
        parentId: navigationIdBySlug.get(navigation.parentSlug),
        createdAt: now,
        updatedAt: now
      });

      navigationIdBySlug.set(navigation.slug, Number(result.lastInsertRowid));
    }

    for (const banner of demoBannerSources) {
      insertBanner.run({
        bannerKey: banner.key,
        kicker: banner.kicker,
        title: banner.title,
        subtitle: banner.subtitle,
        imageUrl: bannerMap[banner.key] || banner.sourceUrl,
        accent: banner.accent,
        createdAt: now,
        updatedAt: now
      });
    }

    for (const content of demoContents) {
      insertContent.run({
        type: content.type,
        navigationId: navigationIdBySlug.get(content.navigationSlug),
        templateCode: content.templateCode,
        title: content.title,
        subtitle: content.subtitle,
        summary: content.summary,
        bodyHtml: content.bodyHtml,
        coverUrl: content.coverUrl,
        thumbnailUrl: content.thumbnailUrl,
        externalUrl: content.externalUrl,
        tagsJson: JSON.stringify(content.tags || []),
        status: content.status,
        accent: content.accent,
        isPinned: content.isPinned,
        isRecommended: content.isRecommended,
        homeSection: content.homeSection,
        sortOrder: content.sortOrder,
        publishedAt: now,
        createdAt: now,
        updatedAt: now
      });
    }
  });

  transaction();
}
