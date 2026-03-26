import dotenv from "dotenv";
import knex from "knex";

dotenv.config();

const knexConfig = {
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  },
};

const db = knex(knexConfig);

export async function saveDb(tbl, data, pkey = "id") {
  if (!data[pkey]) {
    const id = db(tbl).insert(data);
    return id || false;
  } else {
    const id = data[pkey];
    delete data[pkey];

    const success = await db(tbl)
      .where({ [pkey]: id })
      .update(data);
    return success ? id : false;
  }
}

export function pickValues(obj, keys) {
  const obj2 = {};

  Object.keys(obj).forEach((v) => {
    if (keys.includes(v)) obj2[v] = obj[v];
  });
  return obj2;
}

export function trim(value) {
  if (typeof value === "string") {
    return value.trim();
  }

  if (Array.isArray(value)) {
    return value.map(trim);
  }

  if (value && typeof value === "object") {
    const newObj = {};
    for (const key in value) {
      newObj[key] = trim(value[key]);
    }
    return newObj;
  }

  return value;
}

export default db;
