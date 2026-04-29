import { getUserById } from "../services/cmsService.js";
import { verifyAdminToken } from "../utils/security.js";

export function requireAdminAuth(req, res, next) {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

  if (!token) {
    res.status(401).json({ message: "未登录或登录状态已失效。" });
    return;
  }

  try {
    const payload = verifyAdminToken(token);
    const user = getUserById(payload.userId);

    if (!user) {
      res.status(401).json({ message: "用户不存在。" });
      return;
    }

    req.adminUser = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "登录凭证无效。", detail: error.message });
  }
}
