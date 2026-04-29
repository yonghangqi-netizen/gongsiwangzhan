import express from "express";
import {
  getHomePayload,
  getPublicContentDetail,
  getPublicContentList,
  getPublicNavigationTree,
  getSiteSettings
} from "../services/cmsService.js";

const router = express.Router();

router.get("/navigation", (_req, res) => {
  res.json(getPublicNavigationTree());
});

router.get("/home", (_req, res) => {
  res.json(getHomePayload());
});

router.get("/site-settings", (_req, res) => {
  res.json(getSiteSettings());
});

router.get("/contents", (req, res) => {
  const { type, navigationId, navigationSlug, homeSection } = req.query;
  res.json(
    getPublicContentList({
      type,
      navigationId,
      navigationSlug,
      homeSection
    })
  );
});

router.get("/contents/:id", (req, res) => {
  const content = getPublicContentDetail(Number(req.params.id));

  if (!content) {
    res.status(404).json({ message: "内容不存在。" });
    return;
  }

  res.json(content);
});

export default router;
