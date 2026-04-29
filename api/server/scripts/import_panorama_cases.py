import json
import os
import re
import sqlite3
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

import requests


API_ROOT = Path(__file__).resolve().parents[2]
REPO_ROOT = API_ROOT.parent
DB_PATH = API_ROOT / "tmp" / "site-admin.sqlite"
PUBLIC_DIR = REPO_ROOT / "web" / "public" / "media" / "imported" / "panorama"
JSON_URL = "https://www.sxlingpai.com/case/vr_cases.json"
HEADERS = {"User-Agent": "Mozilla/5.0"}

CATEGORY_ORDER = ["企业", "其他", "展馆/博物馆", "普教", "景区", "酒店", "高教"]
CATEGORY_SLUGS = {
    "企业": ("enterprise", "blue"),
    "其他": ("other", "cyan"),
    "展馆/博物馆": ("exhibition-museum", "violet"),
    "普教": ("primary-education", "emerald"),
    "景区": ("scenic", "cyan"),
    "酒店": ("hotel", "amber"),
    "高教": ("higher-education", "blue"),
}

RECOMMENDED_CATEGORIES = {"景区", "展馆/博物馆", "高教"}
GENERIC_TITLES = {
    "全景制作-VR全景制作创作分享平台-众智精图全景",
    "全景制作-VR全景制作创作分享平台-众智精图全景 ",
}

META_THUMB_RE = re.compile(
    r"<meta[^>]+name=[\"']weichat-share-thumb[\"'][^>]+content=[\"']([^\"']+)[\"']",
    re.I,
)
TITLE_RE = re.compile(r"<title>(.*?)</title>", re.I | re.S)
PASSWORD_RE = re.compile(r'password\s*=\s*"([^"]*)"')


def now_iso():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def fetch_json():
    response = requests.get(JSON_URL, timeout=30)
    response.raise_for_status()
    return response.json()


def normalize_name(case_name, page_title):
    case_name = (case_name or "").strip()
    page_title = (page_title or "").strip()

    if not case_name and page_title and page_title not in GENERIC_TITLES:
        return page_title

    return case_name or page_title or "未命名全景案例"


def probe_case(case):
    result = {
        "id": case["id"],
        "url": case["url"],
        "categories": case.get("categories", []),
        "year": case.get("year"),
        "usage": case.get("usage"),
        "years": case.get("years", []),
        "usages": case.get("usages", []),
        "name": case.get("name"),
    }

    try:
        html = requests.get(case["url"], timeout=30, headers=HEADERS).text
        thumb_match = META_THUMB_RE.search(html)
        title_match = TITLE_RE.search(html)
        password_match = PASSWORD_RE.search(html)
        result["page_title"] = title_match.group(1).strip() if title_match else ""
        result["thumb_url"] = thumb_match.group(1).strip() if thumb_match else ""
        result["password"] = password_match.group(1).strip() if password_match else ""
    except Exception as error:
        result["page_title"] = ""
        result["thumb_url"] = ""
        result["password"] = ""
        result["error"] = str(error)

    result["final_name"] = normalize_name(result["name"], result["page_title"])
    return result


def sanitize_filename(value):
    return re.sub(r"[^a-zA-Z0-9_-]+", "-", value).strip("-") or "cover"


def download_thumb(case_info):
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    thumb_url = case_info.get("thumb_url")
    target = PUBLIC_DIR / f"{sanitize_filename(case_info['id'])}.jpg"

    if thumb_url:
        try:
            clean_thumb_url = thumb_url.split("?")[0]
            image_headers = {
                **HEADERS,
                "Referer": case_info["url"],
            }
            response = requests.get(clean_thumb_url, timeout=30, headers=image_headers)
            response.raise_for_status()
            target.write_bytes(response.content)
            return f"/media/imported/panorama/{target.name}"
        except Exception:
            pass

    svg_target = PUBLIC_DIR / f"{sanitize_filename(case_info['id'])}.svg"
    category = case_info.get("categories", ["其他"])[0]
    accent = {
        "企业": "#2563eb",
        "其他": "#0891b2",
        "展馆/博物馆": "#7c3aed",
        "普教": "#059669",
        "景区": "#06b6d4",
        "酒店": "#d97706",
        "高教": "#1d4ed8",
    }.get(category, "#2563eb")
    subtitle = " / ".join(case_info.get("categories", [])) or "全景案例"
    title = case_info["final_name"]
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{accent}"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <circle cx="1030" cy="120" r="220" fill="rgba(255,255,255,0.08)"/>
  <circle cx="160" cy="690" r="260" fill="rgba(255,255,255,0.05)"/>
  <text x="90" y="150" fill="rgba(255,255,255,0.72)" font-size="34" font-family="Microsoft YaHei, PingFang SC, sans-serif">{subtitle}</text>
  <foreignObject x="84" y="220" width="1032" height="420">
    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: Microsoft YaHei, PingFang SC, sans-serif; color: white; font-size: 64px; font-weight: 700; line-height: 1.25; word-break: break-word;">
      {title}
    </div>
  </foreignObject>
  <text x="90" y="728" fill="rgba(255,255,255,0.62)" font-size="28" font-family="Microsoft YaHei, PingFang SC, sans-serif">该案例未获取到外部预览图，已使用标题封面卡作为匹配封面。</text>
</svg>"""
    svg_target.write_text(svg, encoding="utf-8")
    return f"/media/imported/panorama/{svg_target.name}"


def build_summary(case_info):
    usage = (case_info.get("usage") or "").strip()
    if usage:
        return usage

    category_text = " / ".join(case_info.get("categories", []))
    year_text = case_info.get("year") or (case_info.get("years") or [""])[0]
    parts = [part for part in [category_text, year_text] if part]
    suffix = f"（{' / '.join(parts)}）" if parts else ""
    return f"{case_info['final_name']} 全景案例{suffix}"


def build_body_html(case_info):
    categories = " / ".join(case_info.get("categories", [])) or "未分类"
    year = case_info.get("year") or "未标注"
    usage = case_info.get("usage") or "未补充使用说明"
    url = case_info["url"]

    return (
        f"<h2>案例信息</h2><p>案例名称：{case_info['final_name']}</p>"
        f"<p>案例分类：{categories}</p>"
        f"<p>年份信息：{year}</p>"
        f"<h2>应用说明</h2><p>{usage}</p>"
        f"<h2>全景链接</h2><p><a href=\"{url}\" target=\"_blank\" rel=\"noreferrer\">打开全景案例</a></p>"
    )


def sync_panorama_navigation(cursor, root_id):
    existing_children = cursor.execute(
        "SELECT id, slug FROM navigations WHERE parent_id = ? ORDER BY sort_order, id",
        (root_id,),
    ).fetchall()
    for child in existing_children:
        cursor.execute("DELETE FROM navigations WHERE id = ?", (child["id"],))

    nav_ids = {}
    now = now_iso()
    for index, category in enumerate(CATEGORY_ORDER, start=1):
        slug, _accent = CATEGORY_SLUGS[category]
        path = f"/vr-panorama?category={slug}"
        cursor.execute(
            """
            INSERT INTO navigations (
              parent_id, label, slug, path, nav_kind, content_type, template_code,
              icon, sort_order, is_visible, created_at, updated_at
            ) VALUES (?, ?, ?, ?, 'child', 'panorama', 'panorama-list', '', ?, 1, ?, ?)
            """,
            (root_id, category, slug, path, index * 10, now, now),
        )
        nav_ids[category] = cursor.lastrowid

    return nav_ids


def import_cases():
    json_data = fetch_json()
    with ThreadPoolExecutor(max_workers=16) as executor:
        case_infos = list(executor.map(probe_case, json_data["cases"]))

    case_infos = [item for item in case_infos if not item.get("password")]

    with ThreadPoolExecutor(max_workers=12) as executor:
        cover_urls = list(executor.map(download_thumb, case_infos))

    for case_info, cover_url in zip(case_infos, cover_urls):
        case_info["cover_local_url"] = cover_url

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    cursor = connection.cursor()

    vr_root = cursor.execute(
        "SELECT id FROM navigations WHERE slug = 'vr-panorama' LIMIT 1"
    ).fetchone()
    if not vr_root:
        raise RuntimeError("未找到 VR全景 根导航。")

    cursor.execute("DELETE FROM contents WHERE type = 'panorama'")
    category_nav_ids = sync_panorama_navigation(cursor, vr_root["id"])

    recommended_ids = set()
    for category in ["景区", "展馆/博物馆", "高教"]:
        for case_info in case_infos:
            if case_info.get("categories", [None])[0] == category and case_info["final_name"]:
                recommended_ids.add(case_info["id"])
                break

    now = now_iso()
    for index, case_info in enumerate(case_infos, start=1):
        primary_category = case_info.get("categories", ["其他"])[0] or "其他"
        navigation_id = category_nav_ids.get(primary_category, category_nav_ids["其他"])
        _slug, accent = CATEGORY_SLUGS.get(primary_category, ("other", "cyan"))
        tags = [primary_category] + [item for item in case_info.get("categories", [])[1:]]
        if case_info.get("year"):
            tags.append(case_info["year"])

        home_section = "vr" if case_info["id"] in recommended_ids else ""
        is_recommended = 1 if case_info["id"] in recommended_ids else 0

        cursor.execute(
            """
            INSERT INTO contents (
              type, navigation_id, template_code, title, subtitle, summary, body_html, cover_url,
              thumbnail_url, external_url, tags_json, status, accent, is_pinned, is_recommended,
              home_section, sort_order, published_at, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, 0, ?, ?, ?, ?, ?, ?)
            """,
            (
                "panorama",
                navigation_id,
                "panorama-list",
                case_info["final_name"],
                " / ".join(case_info.get("categories", [])) or "全景案例",
                build_summary(case_info),
                build_body_html(case_info),
                case_info["cover_local_url"],
                case_info["cover_local_url"],
                case_info["url"],
                json.dumps(tags, ensure_ascii=False),
                accent,
                is_recommended,
                home_section,
                index * 10,
                now,
                now,
                now,
            ),
        )

    connection.commit()
    connection.close()

    fallback_count = sum(1 for item in case_infos if item["cover_local_url"].endswith(".svg"))
    print(
        json.dumps(
            {
                "imported": len(case_infos),
                "categories": CATEGORY_ORDER,
                "recommended": list(recommended_ids),
                "fallbackCovers": fallback_count,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    import_cases()
