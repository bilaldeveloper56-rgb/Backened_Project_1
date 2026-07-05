import express from "express";
import { connection } from "./src/config/db.js";
import { config } from "dotenv";
import AuthRoutes from "./src/routes/authRoutes.js";
import StudentRoutes from "./src/routes/studentRoutes.js";

config();
const app = express();
app.use(express.json({ strict: false }));
connection();
app.use("/auth", AuthRoutes);
app.use("/student", StudentRoutes);

app.get("/", (req, res) => {
  res.send("Hello this is the home page");
});
app.get("/get", (req, res) => {
  res.send("Hello Welcome");
});
app.listen(9000, () => {
  console.log("http://localhost:9000");
});
