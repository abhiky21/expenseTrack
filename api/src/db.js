import dotenv from "dotenv";
import knex from "knex";

dotenv.config({
  path: "../.env",
});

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

export default db;

export function pickValues( obj, keys ) {
  const obj2 = {};

  Object.keys(obj).forEach((v) => {
    if(keys.includes(v)) obj2[v] = obj[v];
  })
  return obj2;
}

const ob = {
  id: 1,
  name: "Abhi",
  age: 22,
  city: "Noida",
};

const ar = ["name", "age"];

console.log(pickValues(ob, ar));

