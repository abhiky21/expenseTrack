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

export default addServicList;
