import db from "../db.js";
import { Router } from "express";
import { currentDY, totalAmount } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const listTransaction = async (req, res) => {
  const { date, id } = req.body;
  console.log("id", id);
  const fields = [
    "t.id",
    "t.title",
    "t.amount",
    "t.time",
    "t.details",
    "c.name as category",
    "s.type as payment",
    "u.name as user",
    "d.date as day",
    "d.total as total",
    "d.id as day_id",
  ];
  const transaction = await db("transaction as t")
    .join("category as c", "t.category_id", "c.id")
    .join("source as s", "t.payment_id", "s.id")
    .join("user as u", "t.user_id", "u.id")
    .join("day as d", "t.day_id", "d.id")
    .select(fields)
    .where({ "d.date": date, "u.id": id });

  const response = {
    id: transaction[0].day_id,
    date: currentDY(transaction[0].day),
    total: totalAmount(transaction),
    transaction: transaction.map((t) => ({
      id: t.id,
      title: t.title,
      amount: t.amount,
      time: t.time,
      details: t.details,
      category: t.category,
      payment: t.payment,
    })),
  };

  return res.status(200).json({ result: response });
};

router.post("/date", listTransaction);

export default router;
