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

export function totalAmount(transaction) {
  const total = transaction.reduce((sum, t) => sum + t.amount, 0);
  return total;
}

export function currentDY(date) {
  const dateDW = {
    yearMonth: dayjs(date).format("MM") + "." + dayjs(date).format("YYYY"),
    weekDay: dayjs(date).format("dddd").slice(0, 3),
    date: dayjs(date).format("DD"),
  };
  return dateDW;
}

export function currentDF(date) {
  return dayjs(date).format("YYYY-MM-DD");
}
