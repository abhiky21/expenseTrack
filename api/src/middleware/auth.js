import { getUser } from "../utils/auth.js";

export async function authUserLogin(req, res, next) {
  const userUid = req.cookies?.uid;
  console.log("userUid", userUid);
  if (!userUid) return res.redirect("http://localhost:3002/serv");
  const user = getUser(userUid);

  if (!user) return res.redirect("http://localhost:3002/serv");

  req.user = user;
  next();
}
