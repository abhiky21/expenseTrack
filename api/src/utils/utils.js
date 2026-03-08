import dayjs from "dayjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";

export function encryptPassword(str) {
  const hmac = crypto.createHmac("sha256", process.env.SALT_KEY_PASS);
  const hashedText = hmac.update(str).digest("hex");
  return hashedText;
}

export function createJwtToken(data, expiresIn = "24h") {
  return jwt.sign(data, process.env.SALT_KEY, { expiresIn });
}

export function currentDT() {
  return dayjs().format("YYYY-MM-DD HH:mm:ss");
}
