import db from "../db.js";
import { Router } from "express";
import { currentDF, currentDY, totalAmount } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const listTransaction = async (req, res) => {
  try {
    const { date, id } = req.body;

    const fields = [
      "t.id",
      "t.title",
      "t.amount",
      "t.time",
      "t.details",
      "c.name as expenseCategory",
      "s.type as payment",
      "u.name as user",
      "d.date as day",
      "d.total as total",
      "d.id as day_id",
    ];

    const transaction = await db("transaction as t")
      .join("expenseCategory as c", "t.expenseCategory_id", "c.id")
      .join("source as s", "t.payment_id", "s.id")
      .join("user as u", "t.user_id", "u.id")
      .join("day as d", "t.day_id", "d.id")
      .select(fields)
      .where({ "d.date": currentDF(date), "u.id": id });

    console.log("transaction", transaction);

    if (!transaction.length) {
      return res
        .status(404)
        .json({ result: null, message: "No transactions found" });
    }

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
        expenseCategory: t.expenseCategory,
        payment: t.payment,
      })),
    };
    console.log(response);

    return res.status(200).json({ result: response });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

router.post("/list", listTransaction);

export default router;
