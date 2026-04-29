import express from "express";
import { requireAdminAuth } from "../middleware/auth.js";
import { getUserByUsername } from "../services/cmsService.js";
import { signAdminToken, verifyPassword } from "../utils/security.js";

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  const user = getUserByUsername(username);

  if (!user || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ message: "用户名或密码错误。" });
    return;
  }

  const token = signAdminToken({
    userId: user.id,
    username: user.username,
    role: user.role
  });

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role
    }
  });
});

router.get("/me", requireAdminAuth, (req, res) => {
  res.json(req.adminUser);
});

export default router;
