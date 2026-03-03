import db from "../db.js";
import { Router } from "express";
const router = Router({ mergeParams: true });

const listServices = async (req, res) => {
  const result = await db.select("*").from("service");
  return res.status(200).json({ result: result });
};

const saveService = async (req, res) => {
  const result = await db("service")
    .where("id", req.body.id)
    .update({ isCompleted: req.body.status });
  return res.status(200).json({ result: result, message: "Updated" });
};

router.get("/list", listServices);

router.post("/save", saveService);

export default router;
