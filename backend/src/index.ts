import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/connectDb";
dotenv.config();

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
  connectDb();
});
