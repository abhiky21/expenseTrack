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

async function addUserData() {
  const user = {
    name: "user",
    email: "user@user.com",
    password: encryptPassword("123456"),
  };
  const [user_id] = await db("users").insert(user);

  const abhi = {
    name: "Abhishek",
    email: "abhiky21@gmail.com",
    password: encryptPassword("121212"),
  };
  await db("users").insert(abhi);

  // Source table dummy data
  const sourceData = {
    type: "UPI",
    user_id: user_id,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const [source_id] = await db("source").insert(sourceData);

  // ExpenseCategory table dummy data
  const expCatList = {
    name: "Grocery",
    icon: "Icon",
    user_id: user_id,
  };
  // for (const category of expCatList) {
  const [expCat_id] = await db("expense_cat").insert(expCatList);

  // Day table dummy data
  const dates = [
    "2026-03-10",
    "2026-03-11",
    "2026-03-12",
    "2026-03-13",
    "2026-03-14",
  ];
  for (const date of dates) {
    const dayData = {
      date: date,
      total: Math.floor(Math.random() * 300),
      user_id: user_id,
    };
    const [day_id] = await db("day").insert(dayData);

    // expense table dummy data
    // const expenseDetails = [
    //   {
    //     title: "Vegetable",
    //     amount: 70.32,
    //     time: "15:45:45",
    //     details: "dummy",
    //     expCat_id: expCat_id,
    //     payment_id: source_id,
    //     day_id: day_id,
    //     user_id: user_id,
    //     createdAt: new Date(),
    //     updatedAt: new Date(),
    //   },
    //   {
    //     title: "Milk",
    //     amount: 20,
    //     time: "11:00:00",
    //     details: "Daily milk",
    //     expCat_id,
    //     payment_id: source_id,
    //     day_id: day_id,
    //     user_id: user_id,
    //     createdAt: new Date(),
    //     updatedAt: new Date(),
    //   },
    // ];
    // await db("expense").insert(expenseDetails);
  }
}

export default async function addInitialData() {
  try {
    await addServicList();
    await addUserData();
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
}
