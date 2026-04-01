import db from "../db.js";
import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { createJwtToken, currentDT, encryptPassword } from "../utils/utils.js";
import { upload } from "../utils/multer.js";
const router = Router({ mergeParams: true });
import { setUser } from "../utils/auth.js";

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const fields = ["id", "name", "email", "password", "photo"];
    const udtl = await db("users").select(fields).where("email", email).first();
    if (!udtl) {
      throw new Error("Invalid username or password.");
    }

    const pass = encryptPassword(password);
    if (udtl.password !== pass) {
      throw new Error("Invalid username or password..");
    }

    const sessioId = uuidv4();
    setUser(sessioId, udtl);
    res.cookie("uid", sessioId);

    console.log(sessioId);

    const token = createJwtToken({ id: udtl.id, created: currentDT() });
    delete udtl.password;
    return res.json({ token, result: udtl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

//user sign-up api
const userSignup = async (req, res) => {
  try {
    const { name, email, password, cnf_password } = req.body;

    if (!name || !email || !password || !cnf_password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== cnf_password) {
      throw new Error("Passwords do not match");
    }

    const exists = await db("users").where({ email: email }).first();

    if (exists) {
      return res.status(400).json({ message: `${email} already exists` });
    }
    const hashedPass = encryptPassword(password);

    const userFields = {
      name: name,
      email: email,
      password: hashedPass,
    };

    await db("users").insert(userFields);

    const fields = ["id", "name", "email", "password", "photo"];
    const udtl = await db("users").select(fields).where("email", email).first();

    if (udtl.password != hashedPass) {
      throw new Error("Invalid email or password..");
    }

    const token = createJwtToken({ id: udtl.id, created: currentDT() });
    delete udtl.password;

    return res.status(200).json({
      token,
      result: udtl,
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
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

const userUpdate = async (req, res) => {};

// router.get("/user", async (req, res) => {});

// router.post("/upload", upload.single("profileImage", userProfile));
// router.post("/upload", (req, res) => res.send("Hello"));

router.post("/login", userLogin);

router.post("/signup", userSignup);

router.post("/userUpdate", userUpdate);

export default router;
