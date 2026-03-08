import db from "../db.js";
import { Router } from "express";
import { createJwtToken, currentDT, encryptPassword } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    const fields = ["id", "name", "email", "password", "photo"];
    const udtl = await db("user").select(fields).where("email", email).first();
    if (!udtl) {
      throw new Error("Invalid username or password.");
    }

    const pass = encryptPassword(password);
    console.log("pass", pass);
    console.log("udtl: ", udtl.password);
    if (udtl.password !== pass) {
      throw new Error("Invalid username or password..");
    }
    const token = createJwtToken({ id: udtl.id, created: currentDT() });
    console.log("token", token);
    delete udtl.password;
    return res.json({ token, result: udtl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

router.post("/login", userLogin);

export default router;
