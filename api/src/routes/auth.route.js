import db from "../db.js";
import { Router } from "express";
import { createJwtToken, currentDT, encryptPassword } from "../utils/utils.js";
import { upload } from "../utils/multer.js";
const router = Router({ mergeParams: true });

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const fields = ["id", "name", "email", "password", "photo"];
    const udtl = await db("users").select(fields).where("email", email).first();
    console.log("udtl: ", udtl);
    if (!udtl) {
      throw new Error("Invalid username or password.");
    }

    const pass = encryptPassword(password);
    if (udtl.password !== pass) {
      throw new Error("Invalid username or password..");
    }
    const token = createJwtToken({ id: udtl.id, created: currentDT() });
    delete udtl.password;
    return res.json({ token, result: udtl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

router.post("/upload", upload.single("profileImage"), async (req, res) => {
  try {
    const id = req.body.userId;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    if (!id) {
      return res.status(400).json({ message: "User ID missing" });
    }

    console.log("id", id);
    const user = await db("users").select("id").where("id", id).first();
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await db("users").where("id", id).update({ photo: fileUrl });
    return res
      .status(200)
      .json({ result: fileUrl, message: "photo upload successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// router.get("/user", async (req, res) => {});

// router.post("/upload", upload.single("profileImage", userProfile));
// router.post("/upload", (req, res) => res.send("Hello"));

router.post("/login", userLogin);

export default router;
