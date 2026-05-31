import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/login", (req, res) => {
  res.send("<h1>Hello this is login</h1>");
});

app.get("/youtube", (req, res) => {
  res.send("<h2>CodingAngryheart</h2>");
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});
