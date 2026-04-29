import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiDir = path.resolve(__dirname, "../..");
const repoDir = path.resolve(apiDir, "..");
const bannerDir = path.join(repoDir, "web", "public", "media", "demo", "banners");

async function downloadFile(sourceUrl, destinationPath) {
  const response = await fetch(sourceUrl);

  if (!response.ok) {
    throw new Error(`Failed to download asset: ${response.status} ${response.statusText}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(destinationPath, buffer);
}

export async function ensureDemoBanners(bannerSources) {
  fs.mkdirSync(bannerDir, { recursive: true });

  const result = {};

  for (const banner of bannerSources) {
    const destinationPath = path.join(bannerDir, banner.fileName);
    const publicUrl = `/media/demo/banners/${banner.fileName}`;

    if (!fs.existsSync(destinationPath)) {
      try {
        await downloadFile(banner.sourceUrl, destinationPath);
      } catch (error) {
        console.warn(`Banner download failed for ${banner.key}:`, error.message);
        result[banner.key] = banner.sourceUrl;
        continue;
      }
    }

    result[banner.key] = publicUrl;
  }

  return result;
}
