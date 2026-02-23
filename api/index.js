import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Home");
});

app.listen(3002, () => {
  console.log("Server running on port 3002...");
});
