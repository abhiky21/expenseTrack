import db from "../src/db.js";
import { encryptPassword } from "../src/utils/utils.js";

async function addServicList() {
  const features = [
    { name: "Automatic Transaction Import (Bank / UPI)" },
    { name: "Manual Cash / Offline Entry" },
    { name: "Categories & Custom Tags" },
    { name: "Budget Setting & Alerts" },
    { name: "Reports & Analytics (Charts & Insights)" },
    { name: "Receipt / Photo Upload with OCR" },
    { name: "Bill Tracking & Recurring Payments" },
    { name: "Split / Group Expenses" },
    { name: "Multi-Account Support" },
    { name: "Net Worth Tracking" },
    { name: "Multi-Currency Support" },
    { name: "Data Backup & Sync" },
    { name: "Security & Privacy Protection" },
    { name: "Smart Auto-Categorization (AI Based)" },
    { name: "Notifications & Reminders" },
    { name: "Export / Import (CSV, PDF, Backup)" },
  ];

  for (const feature of features) {
    const exists = await db("service").where({ name: feature.name }).first();

    if (!exists) {
      await db("service").insert(feature);
    }
  }
}

async function addCategoryList() {
  const category = [
    {
      name: "Grocery",
      icon: "🛒",
    },
    {
      name: "Transport",
      icon: "🚗",
    },
    {
      name: "Food",
      icon: "🍟",
    },
    {
      name: "Metro",
      icon: "🚝",
    },
  ];

  for (const cate of category) {
    await db("category").insert(cate);
  }
}
async function addDay() {
  const dayData = {
    date: "2026-03-06",
    total: 500.0,
  };
  await db("day").insert(dayData);
}

async function addTransaction() {
  const transactionData = {
    day_id: 1,
    category_id: 1,
    title: "milk",
    amount: 32.5,
    payment_method: "UPI",
  };

  await db("transaction").insert(transactionData);
}

async function addUserData() {
  const user = {
    name: "user",
    email: "user@user.com",
    password: encryptPassword("123456"),
  };
  await db("user").insert(user);
}

export default async function addInitialData() {
  try {
    await addServicList();
    await addCategoryList();
    await addDay();
    await addTransaction();
    await addUserData();
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
}
