import crypto from "node:crypto";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.ADMIN_JWT_SECRET || "vr-digital-admin-local-secret";

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedValue) {
  const [salt, hash] = String(storedValue || "").split(":");

  if (!salt || !hash) {
    return false;
  }

  const checkHash = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(checkHash, "hex"));
}

export function signAdminToken(payload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "24h"
  });
}

export function verifyAdminToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
