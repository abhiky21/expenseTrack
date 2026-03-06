import db from "../src/db.js";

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
    // if (!exists) {
    //   await db("service").insert(cate);
    // }
  }
}

// async function addDay() {

// }
export default async function addInitialData() {
  try {
    await addServicList();
    await addCategoryList();
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
}
