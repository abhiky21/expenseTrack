import db from "../db.js";
import { Router } from "express";
import { currentDF, currentDY, totalAmount } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const listExpense = async (req, res) => {
  const { id } = req.body;

  const fields = ["id", "title"];

  const data = await db.select(fields).from("expense").where({ user_id: id });

  return res.status(200).json({ result: data, message: "Success" });
};

router.get("/list", listExpense);

export default router;
