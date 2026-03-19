import db, { saveDb, trim } from "../db.js";
import { Router } from "express";
const router = Router({ mergeParams: true });

const listServices = async (req, res) => {
  const result = await db.select("*").from("service");
  return res.status(200).json({ result: result });
};

const saveService = async (req, res) => {
  const data = trim(req.body);

  try {
    const result = await saveDb("service", data);
    return res
      .status(200)
      .json({ result: result, message: "Saved Successfully" });
  } catch (e) {
    let msg = e.message || "Error! Try again.";
    return res.status(400).json({ message: msg });
  }
};

router.get("/list", listServices);

router.post("/save", saveService);

export default router;
