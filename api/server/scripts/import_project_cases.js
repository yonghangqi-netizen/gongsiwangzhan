import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { initializeDatabase, db, getDatabasePath } from "../db/database.js";
import { projectCaseNavigation, projectCases } from "../data/projectCasesImportData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiDir = path.resolve(__dirname, "../..");
const repoDir = path.resolve(apiDir, "..");
const caseSourceDir = path.join(repoDir, "case");
const uploadDir = path.join(repoDir, "web", "public", "media", "uploads", "lingpai-project-cases");

function nowIso() {
  return new Date().toISOString();
}

function slugifyFilePart(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createDefaultBodyHtml(item) {
  const tags = Array.isArray(item.tags) && item.tags.length
    ? `<p><strong>关键词:</strong> ${item.tags.join(" / ")}</p>`
    : "";

  return [
    `<p>${item.summary}</p>`,
    tags,
    `<p>该项目围绕「${item.title}」的真实应用场景展开，将凌派信息在三维建模、交互体验、数据可视化与场景化表达上的能力融合到统一方案中，适合用于展示、教学、汇报或运营管理等复合型场景。</p>`,
    `<p>从技术实现到界面呈现，再到具体业务环节的串联，这类案例体现了凌派信息将抽象业务流程转化为可视、可学、可演示内容的能力，也为后续项目延展和行业复制提供了较好的基础。</p>`
  ]
    .filter(Boolean)
    .join("");
}

function buildSubtitle(item) {
  return item.summary;
}

function buildImageFileName(item) {
  const titleSlug = slugifyFilePart(item.title);
  const suffix = titleSlug || slugifyFilePart(item.categoryKey) || "project-case";
  return `${String(item.sourceIndex).padStart(2, "0")}-${suffix}.jpg`;
}

await initializeDatabase();

fs.mkdirSync(uploadDir, { recursive: true });

const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
const backupPath = path.join(path.dirname(getDatabasePath()), `site-admin.before-project-cases.${timestamp}.sqlite`);
await db.backup(backupPath);

const rootNavigation = db
  .prepare("SELECT * FROM navigations WHERE path = '/digital-twin' LIMIT 1")
  .get();

if (!rootNavigation) {
  throw new Error("Navigation '/digital-twin' not found");
}

const now = nowIso();

const insertNavigation = db.prepare(`
  INSERT INTO navigations (
    parent_id, label, slug, path, nav_kind, content_type, template_code,
    icon, sort_order, is_visible, created_at, updated_at
  )
  VALUES (
    @parentId, @label, @slug, @path, @navKind, @contentType, @templateCode,
    @icon, @sortOrder, @isVisible, @createdAt, @updatedAt
  )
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
    UPDATE navigations
    SET label = @label,
        template_code = @templateCode,
        icon = @icon,
        updated_at = @updatedAt
    WHERE id = @id
  `).run({
    id: rootNavigation.id,
    label: "项目案例",
    templateCode: "case-list",
    icon: "Boxes",
    updatedAt: now
  });

  db.prepare("DELETE FROM contents WHERE type = 'case'").run();
  db.prepare("DELETE FROM navigations WHERE parent_id = ?").run(rootNavigation.id);

  const navigationIdByKey = new Map();

  for (const item of projectCaseNavigation) {
    const result = insertNavigation.run({
      parentId: rootNavigation.id,
      label: item.label,
      slug: item.slug,
      path: item.path,
      navKind: "child",
      contentType: "case",
      templateCode: "case-list",
      icon: item.icon,
      sortOrder: item.sortOrder,
      isVisible: 1,
      createdAt: now,
      updatedAt: now
    });

    navigationIdByKey.set(item.key, Number(result.lastInsertRowid));
  }

  db.prepare(`
    UPDATE banners
    SET kicker = @kicker,
        title = @title,
        subtitle = @subtitle,
        accent = @accent,
        updated_at = @updatedAt
    WHERE banner_key = 'twin'
  `).run({
    kicker: "Project Cases",
    title: "项目案例",
    subtitle:
      "围绕数字孪生、虚拟仿真、AR/MR 与沉浸展示，集中呈现凌派信息在教育、工业、园区、文旅和能源场景中的项目案例。",
    accent: "violet",
    updatedAt: now
  });

  projectCases.forEach((item, index) => {
    const sourceName = `凌派项目案例_${String(item.sourceIndex).padStart(2, "0")}.jpg`;
    const sourcePath = path.join(caseSourceDir, sourceName);

    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Missing source image: ${sourceName}`);
    }

    const targetFileName = buildImageFileName(item);
    const targetPath = path.join(uploadDir, targetFileName);
    fs.copyFileSync(sourcePath, targetPath);

    const publicUrl = `/media/uploads/lingpai-project-cases/${targetFileName}`;
    const navigationId = navigationIdByKey.get(item.categoryKey);
    const categoryMeta = projectCaseNavigation.find((entry) => entry.key === item.categoryKey);

    insertContent.run({
      type: "case",
      navigationId,
      templateCode: "article-detail",
      title: item.title,
      subtitle: buildSubtitle(item),
      summary: item.summary,
      bodyHtml: item.customBodyHtml || createDefaultBodyHtml(item),
      coverUrl: publicUrl,
      thumbnailUrl: publicUrl,
      externalUrl: "",
      tagsJson: JSON.stringify(item.tags || []),
      status: "published",
      accent: categoryMeta?.accent || "violet",
      isPinned: item.isPinned ? 1 : 0,
      isRecommended: item.isRecommended ? 1 : 0,
      homeSection: item.homeSection || "",
      sortOrder: index,
      publishedAt: now,
      createdAt: now,
      updatedAt: now
    });
  });
});

transaction();

console.log(`Project cases imported: ${projectCases.length}`);
console.log(`Database backup: ${backupPath}`);
