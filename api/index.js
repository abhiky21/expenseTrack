import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import routes from "./src/routes/routes.js";

const app = express();
app.use(cors());
app.use("/uploads", express.static("./uploads"));
app.use(bodyParser.json());

app.use(express.urlencoded({ extended: false }));

app.use("/api", routes);

app.listen(8002, () => {
  console.log("Server running on port 8002...");
});
