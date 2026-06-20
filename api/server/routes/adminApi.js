import express from "express";
import fs from "node:fs";
import path from "node:path";
import multer from "multer";
import { fileURLToPath } from "node:url";
import { requireAdminAuth } from "../middleware/auth.js";
import {
  createMediaRecord,
  deleteContent,
  deleteNavigation,
  deleteTemplate,
  getAdminBootstrap,
  getContentById,
  getDashboardData,
  getSiteSettings,
  getStorageInfo,
  listBanners,
  listContents,
  listMedia,
  listNavigationTree,
  listTemplates,
  saveBanner,
  saveContent,
  saveNavigation,
  saveSiteSettings,
  saveTemplate
} from "../services/cmsService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiDir = path.resolve(__dirname, "../..");
const repoDir = path.resolve(apiDir, "..");
const standaloneUploadDir = path.join(apiDir, "public", "media", "uploads");
const repoUploadDir = path.join(repoDir, "web", "public", "media", "uploads");
const uploadDir = fs.existsSync(path.join(apiDir, "public")) || !fs.existsSync(path.join(repoDir, "web", "public"))
  ? standaloneUploadDir
  : repoUploadDir;

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDir),
  filename: (_req, file, callback) => {
    const safeName = file.originalname.replace(/[^\w.-]+/g, "-");
    callback(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({ storage });
const router = express.Router();

router.use(requireAdminAuth);

router.get("/bootstrap", (_req, res) => {
  res.json(getAdminBootstrap());
});

router.get("/dashboard", (_req, res) => {
  res.json({
    ...getDashboardData(),
    storage: getStorageInfo()
  });
});

router.get("/site-settings", (_req, res) => {
  res.json(getSiteSettings());
});

router.put("/site-settings", (req, res) => {
  res.json(saveSiteSettings(req.body || {}));
});

router.get("/templates", (_req, res) => {
  res.json(listTemplates());
});

router.post("/templates", (req, res) => {
  res.json(saveTemplate(req.body || {}));
});

router.put("/templates/:id", (req, res) => {
  res.json(saveTemplate({ ...(req.body || {}), id: Number(req.params.id) }));
});

router.delete("/templates/:id", (req, res) => {
  deleteTemplate(Number(req.params.id));
  res.json({ ok: true });
});

router.get("/navigations", (_req, res) => {
  res.json(listNavigationTree());
});

router.post("/navigations", (req, res) => {
  res.json(saveNavigation(req.body || {}));
});

router.put("/navigations/:id", (req, res) => {
  res.json(saveNavigation({ ...(req.body || {}), id: Number(req.params.id) }));
});

router.delete("/navigations/:id", (req, res) => {
  deleteNavigation(Number(req.params.id));
  res.json({ ok: true });
});

router.get("/banners", (_req, res) => {
  res.json(listBanners());
});

router.put("/banners/:key", (req, res) => {
  res.json(saveBanner(req.params.key, req.body || {}));
});

router.get("/contents", (req, res) => {
  const { type, navigationId, navigationSlug, status, homeSection } = req.query;
  res.json(
    listContents({
      type,
      navigationId,
      navigationSlug,
      status,
      homeSection
    })
  );
});

router.get("/contents/:id", (req, res) => {
  const item = getContentById(Number(req.params.id));

  if (!item) {
    res.status(404).json({ message: "内容不存在。" });
    return;
  }

  res.json(item);
});

router.post("/contents", (req, res) => {
  res.json(saveContent(req.body || {}));
});

router.put("/contents/:id", (req, res) => {
  res.json(saveContent({ ...(req.body || {}), id: Number(req.params.id) }));
});

router.delete("/contents/:id", (req, res) => {
  deleteContent(Number(req.params.id));
  res.json({ ok: true });
});

router.get("/media", (_req, res) => {
  res.json(listMedia());
});

router.post("/media/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: "缺少上传文件。" });
    return;
  }

  const url = `/media/uploads/${req.file.filename}`;
  const media = createMediaRecord({
    title: req.body?.title || req.file.originalname,
    fileName: req.file.filename,
    url,
    mimeType: req.file.mimetype
  });

  res.json(media);
});

router.get("/meta", (_req, res) => {
  res.json({
    templateTypes: ["page", "panorama", "case", "news", "detail"],
    contentTypes: ["panorama", "case", "news"],
    contentStatus: ["draft", "published"],
    homeSections: ["", "vr", "twin", "news"],
    accents: ["blue", "violet", "cyan", "emerald", "amber"]
  });
});

export default router;
