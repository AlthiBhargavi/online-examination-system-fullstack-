import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

import examRoutes from "./routes/examRoutes.js";
import db from "./config/db.js";
console.log("Loaded authRoutes:", authRoutes); 

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());   // <- MUST COME BEFORE ROUTES

// test DB route
app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err) => {
    if (err) {
      return res.status(500).json({ message: "SQL NOT CONNECTED" });
    }
    res.json({ message: "SQL CONNECTED SUCCESSFULLY" });
  });
});

// routes
app.use("/api/auth", authRoutes);
app.use("/api/exam", examRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
