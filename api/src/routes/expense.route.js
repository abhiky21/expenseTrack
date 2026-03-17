import db from "../db.js";
import { Router } from "express";
import { currentDF, currentDY, totalAmount } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const listExpense = async (req, res) => {
  try {
    const { date, id } = req.body;

    const fields = [
      "t.id",
      "t.title",
      "t.amount",
      "t.time",
      "t.details",
      "e.name as expense_cat",
      "s.type as payment",
      "u.name as user",
      "d.date as day",
      "d.total as total",
      "d.id as day_id",
    ];

    const expense = await db("expense as t")
      .join("expense_cat as e", "t.expense_cat_id", "e.id")
      .join("source as s", "t.payment_id", "s.id")
      .join("users as u", "t.user_id", "u.id")
      .join("day as d", "t.day_id", "d.id")
      .select(fields)
      .where({ "d.date": currentDF(date), "u.id": id });

    console.log("expense", expense);

    if (!expense.length) {
      return res
        .status(404)
        .json({ result: null, message: "No expenses found" });
    }

    const response = {
      id: expense[0].day_id,
      date: currentDY(expense[0].day),
      total: totalAmount(expense),
      expense: expense.map((t) => ({
        id: t.id,
        title: t.title,
        amount: t.amount,
        time: t.time,
        details: t.details,
        expense_cat: t.expense_cat,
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

const expCatSave = async (req, res) => {
  try {
    const { name, id } = req.body;

    console.log("id & name: ", id, name);

    const exists = await db("user").where({ id: id }).first();

    if (!exists) {
      return res.json({ message: "User not authenticated" });
    }

    const expCatList = {
      name: name,
      user_id: id,
    };

    const expCat_id = await db("expense_cat").insert(expCatList);

    return res
      .status(200)
      .json({ result: expCat_id, message: "Value Inserted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

const expCatDel = async (req, res) => {
  try {
    const { id } = req.body;

    console.log("id: ", id);

    const exists = await db("expense_cat").where({ id: id }).first();

    if (!exists) {
      return res.json({ message: "User not authenticated" });
    }

    await db("expense_cat").where({ id: id }).del();

    return res.status(200).json({ message: "Expense deleted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

router.post("/list", listExpense);

router.post("/save", expCatSave);

router.delete("/del", expCatDel);

export default router;
