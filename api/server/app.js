import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { initializeDatabase } from "./db/database.js";
import adminApiRouter from "./routes/adminApi.js";
import adminAuthRouter from "./routes/adminAuth.js";
import publicApiRouter from "./routes/publicApi.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiDir = path.resolve(__dirname, "..");
const repoDir = path.resolve(apiDir, "..");
const standaloneDistDir = path.join(apiDir, "dist");
const standalonePublicDir = path.join(apiDir, "public");
const repoDistDir = path.join(repoDir, "web", "dist");
const repoPublicDir = path.join(repoDir, "web", "public");
const distDir = fs.existsSync(standaloneDistDir) || !fs.existsSync(repoDistDir)
  ? standaloneDistDir
  : repoDistDir;
const publicDir = fs.existsSync(standalonePublicDir) || !fs.existsSync(repoPublicDir)
  ? standalonePublicDir
  : repoPublicDir;

export async function createServer() {
  await initializeDatabase();

  const app = express();

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use("/media", express.static(path.join(publicDir, "media")));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "vr-digital-website",
      stage: "cms-backend"
    });
  });

  app.use("/api/public", publicApiRouter);
  app.use("/api/admin/auth", adminAuthRouter);
  app.use("/api/admin", adminApiRouter);

  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));

    app.get("/{*path}", (req, res, next) => {
      if (req.path.startsWith("/api") || req.path.startsWith("/media")) {
        next();
        return;
      }

      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    app.get("/", (_req, res) => {
      res.type("text/plain").send(
        "Production build not found. Upload api/dist or run the web build first."
      );
    });
  }

  return app;
}
