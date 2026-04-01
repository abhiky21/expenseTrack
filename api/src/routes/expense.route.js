import db, { trim } from "../db.js";
import { Router } from "express";
import { currentDF, currentDY, totalAmount } from "../utils/utils.js";
const router = Router({ mergeParams: true });

const listExpense = async (req, res) => {
  // return res.status(200).json({ message: "Working", result: req.user });
  try {
    let { created_from, created_to } = trim(req.query || {});
    // const { id } = req.user.id;

    console.log("from: ", created_from, created_to);

    // console.log("id: ", req.user.id);

    const fields = [
      "e.id",
      "e.title",
      "e.amount",
      "e.details",
      "e.created",
      "ec.name as category",
      "s.type as payment",
    ];

    const query = db("expense as e")
      .join("expense_cat as ec", "e.category_id", "ec.id")
      .join("source as s", "e.payment_id", "s.id")
      .select(fields);

    // if (id) {
    //   query.where("e.id", id);
    // }

    // CASE 1: both dates
    if (created_from && created_to) {
      const start = `${created_from} 00:00:00`;

      const endDate = new Date(created_to);
      endDate.setDate(endDate.getDate() + 1);
      const end = endDate.toISOString().slice(0, 19).replace("T", " ");

      query.where("e.created", ">=", start).andWhere("e.created", "<", end);
    }

    // CASE 2: single date
    else if (created_from || created_to) {
      const date = created_from || created_to;

      const start = `${date} 00:00:00`;

      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      const end = endDate.toISOString().slice(0, 19).replace("T", " ");

      query.where("e.created", ">=", start).andWhere("e.created", "<", end);
    }

    const result = await query;

    return res.status(200).json({ result });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error" });
  }
};

const expCatSave = async (req, res) => {
  try {
    const { name, id } = req.body;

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

router.get("/list", listExpense);

export default router;
