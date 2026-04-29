import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import { defaultSiteSettings } from "../data/siteSettingsSeed.js";
import { seedDatabase } from "./seed.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "../..");
const dbPath = path.join(rootDir, "tmp", "site-admin.sqlite");

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new Database(dbPath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      file_name TEXT NOT NULL,
      url TEXT NOT NULL,
      mime_type TEXT DEFAULT '',
      kind TEXT DEFAULT 'image',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL,
      description TEXT DEFAULT '',
      supports_detail INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS navigations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      parent_id INTEGER,
      label TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      path TEXT NOT NULL UNIQUE,
      nav_kind TEXT NOT NULL DEFAULT 'page',
      content_type TEXT NOT NULL DEFAULT 'page',
      template_code TEXT DEFAULT '',
      icon TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY(parent_id) REFERENCES navigations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS banners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      banner_key TEXT NOT NULL UNIQUE,
      kicker TEXT DEFAULT '',
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      accent TEXT DEFAULT 'blue',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      navigation_id INTEGER NOT NULL,
      template_code TEXT DEFAULT '',
      title TEXT NOT NULL,
      subtitle TEXT DEFAULT '',
      summary TEXT DEFAULT '',
      body_html TEXT DEFAULT '',
      cover_url TEXT DEFAULT '',
      thumbnail_url TEXT DEFAULT '',
      external_url TEXT DEFAULT '',
      tags_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'draft',
      accent TEXT DEFAULT 'blue',
      is_pinned INTEGER NOT NULL DEFAULT 0,
      is_recommended INTEGER NOT NULL DEFAULT 0,
      home_section TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      published_at TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY(navigation_id) REFERENCES navigations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      site_name TEXT NOT NULL DEFAULT '',
      company_name TEXT NOT NULL DEFAULT '',
      logo_url TEXT DEFAULT '',
      site_description TEXT DEFAULT '',
      footer_text TEXT DEFAULT '',
      copyright_text TEXT DEFAULT '',
      icp_text TEXT DEFAULT '',
      contact_phone TEXT DEFAULT '',
      contact_email TEXT DEFAULT '',
      contact_address TEXT DEFAULT '',
      contact_person TEXT DEFAULT '',
      contact_wechat TEXT DEFAULT '',
      contact_hours TEXT DEFAULT '',
      seo_title TEXT DEFAULT '',
      seo_keywords TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      about_kicker TEXT DEFAULT '',
      about_title TEXT DEFAULT '',
      about_intro TEXT DEFAULT '',
      about_stats_json TEXT NOT NULL DEFAULT '[]',
      about_strengths_json TEXT NOT NULL DEFAULT '[]',
      about_team_json TEXT NOT NULL DEFAULT '[]',
      quick_facts_json TEXT NOT NULL DEFAULT '[]',
      footer_services_json TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}

function ensureSiteSettings() {
  const now = new Date().toISOString();

  db.prepare(`
    INSERT OR IGNORE INTO site_settings (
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
  `).run({
    ...defaultSiteSettings,
    aboutStatsJson: JSON.stringify(defaultSiteSettings.aboutStats),
    aboutStrengthsJson: JSON.stringify(defaultSiteSettings.aboutStrengths),
    aboutTeamJson: JSON.stringify(defaultSiteSettings.aboutTeam),
    quickFactsJson: JSON.stringify(defaultSiteSettings.quickFacts),
    footerServicesJson: JSON.stringify(defaultSiteSettings.footerServices),
    createdAt: now,
    updatedAt: now
  });
}

export async function initializeDatabase() {
  migrate();
  const hasUsers = db.prepare("SELECT COUNT(*) AS total FROM users").get().total > 0;

  if (!hasUsers) {
    await seedDatabase(db);
  }

  ensureSiteSettings();

  return db;
}

export function getDatabasePath() {
  return dbPath;
}
