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
  return await db.transaction(async (trx) => {
    const now = new Date();

    // 🔒 STRICT: only one user allowed
    const userData = {
      name: "User",
      email: "user@user.com",
      password: encryptPassword("123456"),
    };

    // Check if user already exists
    let user = await trx("users").where({ email: userData.email }).first();

    let userId;

    if (user) {
      userId = user.id;
    } else {
      [userId] = await trx("users").insert(userData);
    }

    const extraUsers = [
      {
        name: "Sahil",
        email: "sahil@user.com",
        password: encryptPassword("123456"),
      },
      {
        name: "Rozy",
        email: "rozy@user.com",
        password: encryptPassword("123456"),
      },
      {
        name: "Vicky",
        email: "vicky@user.com",
        password: encryptPassword("123456"),
      },
      {
        name: "Abhishek",
        email: "abhishek@user.com",
        password: encryptPassword("123456"),
      },
      {
        name: "Nikita",
        email: "nikita@user.com",
        password: encryptPassword("123456"),
      },
    ];

    for (let eu of extraUsers) {
      const exists = await trx("users").where({ email: eu.email }).first();

      if (!exists) {
        await trx("users").insert(eu);
      }
    }

    // 🔁 Clean old data for this user (important for repeat runs)
    await trx("expense").where({ user_id: userId }).del();
    await trx("day").where({ user_id: userId }).del();
    await trx("expense_cat").where({ user_id: userId }).del();
    await trx("source").where({ user_id: userId }).del();

    // Source
    const [sourceId] = await trx("source").insert({
      type: "UPI",
      user_id: userId,
      createdAt: now,
      updatedAt: now,
    });

    // Category
    const [categoryId] = await trx("expense_cat").insert({
      name: "Grocery",
      icon: "cart",
      user_id: userId,
    });

    // Helpers
    const items = ["Milk", "Vegetable", "Fruits", "Snacks"];

    const randomAmount = () => +(Math.random() * (200 - 20) + 20).toFixed(2);

    const randomItem = () => items[Math.floor(Math.random() * items.length)];

    const randomTime = () => {
      const h = String(Math.floor(Math.random() * 24)).padStart(2, "0");
      const m = String(Math.floor(Math.random() * 60)).padStart(2, "0");
      return `${h}:${m}:00`;
    };

    const dates = [
      "2026-03-10",
      "2026-03-11",
      "2026-03-12",
      "2026-03-13",
      "2026-03-14",
    ];

    for (const date of dates) {
      const [dayId] = await trx("day").insert({
        date,
        total: 0, // will compute later
        user_id: userId,
      });

      const expenses = Array.from({ length: 3 }).map(() => ({
        title: randomItem(),
        amount: randomAmount(),
        time: randomTime(),
        details: "auto generated",
        category_id: categoryId,
        payment_id: sourceId,
        day_id: dayId,
        user_id: userId,
        createdAt: now,
        updatedAt: now,
      }));

      await trx("expense").insert(expenses);

      // ✅ Fix your earlier mistake: total should NOT be random
      const total = expenses.reduce((sum, e) => sum + e.amount, 0);

      await trx("day").where({ id: dayId }).update({ total });
    }
  });
}

export default async function addInitialData() {
  try {
    await addServicList();
    await addUserData();
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
}
