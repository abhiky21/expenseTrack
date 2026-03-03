import db from "../db.js";
import { Router } from "express";
const router = Router({ mergeParams: true });

const listServices = async (req, res) => {
  const result = await db.select("*").from("service");
  return res.status(200).json({ result: result });
};

router.get("/list", listServices);

export default router;
