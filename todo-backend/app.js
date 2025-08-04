import express from "express";
import dotenv from "dotenv";
import TodoRoutes from "./routes/todo.routes.js";
import { connectDB } from "./config/db.js";
import cors from "cors";

dotenv.config();

connectDB();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json())
app.use("/api/todo", TodoRoutes);

const PORT = process.env.PORT || "4000";

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
