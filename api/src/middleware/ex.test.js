import jwt from "jsonwebtoken";

export function authMiddleWare(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.SALT_KEY);
    req.user = decoded;

    next;
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
