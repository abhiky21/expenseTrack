import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Home");
});

const records = [
  { id: 1, name: "A", status: 1 },
  { id: 2, name: "B", status: 1 },
  { id: 3, name: "C", status: 0 },
  { id: 4, name: "D", status: 1 },
  { id: 5, name: "E", status: 0 },
];

app.get("/services", (req, res) => {
  res.json({ result: records });
});

app.listen(8002, () => {
  console.log("Server running on port 8002...");
});
