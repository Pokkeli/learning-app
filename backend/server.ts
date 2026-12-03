import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import type { RowDataPacket, ResultSetHeader } from "mysql2";
import path from "node:path";

import { isValidConfidence, isNonBlankString } from "./validation.js";

const app = express();
app.use(cors());
app.use(express.json());
const PORT = Number(process.env.PORT ?? 3001);

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true
});

app.get("/api/entries", async (req, res) => {
  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT id, topic, entry_date AS date,
              learned, confidence, category
       FROM learning_entries
       ORDER BY id`
    );

    res.json(rows);
  } catch (error) {
    console.error("Database query failed:", error instanceof Error ? error.message : "Unknown error");
    res.status(500).json({ error: "Could not load entries" });
  }
});

app.post("/api/entries", async (req, res) => {
  const { topic, date, learned, confidence, category } = req.body;

  if (!isNonBlankString(topic) ||
      typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !isNonBlankString(learned) ||
      !isValidConfidence(confidence) ||
      !isNonBlankString(category)) {
      return res.status(400).json({ error: "Invalid learning entry" });
  }

  try {
    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO learning_entries
       (topic, entry_date, learned, confidence, category)
       VALUES (?, ?, ?, ?, ?)`,
      [topic.trim(), date, learned.trim(), confidence, category.trim()]
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error("Could not save entry:", error instanceof Error ? error.message : "Unknown error");
    res.status(500).json({ error: "Could not save entry" });
  }
});

if (process.env.NODE_ENV === "production") {
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });
  const frontendDirectory = path.resolve(process.cwd(), "../dist");
  app.use(express.static(frontendDirectory));
  app.get(/.*/, (_req, res) => {
    res.sendFile("index.html", { root: frontendDirectory });
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
