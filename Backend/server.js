import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
app.use(cors());
app.use(bodyParser.json());

let db;
(async () => {
  db = await open({
    filename: "./data/reservations.db",
    driver: sqlite3.Database
  });
  await db.exec(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    date TEXT,
    time TEXT,
    people INTEGER
  )`);
})();

app.get("/api/reservations", async (req, res) => {
  const rows = await db.all("SELECT * FROM reservations");
  res.json(rows);
});

app.post("/api/reservations", async (req, res) => {
  const { name, phone, date, time, people } = req.body;
  if (!name || !phone || !date || !time || !people)
    return res.status(400).json({ message: "All fields required" });

  await db.run(
    "INSERT INTO reservations (name, phone, date, time, people) VALUES (?, ?, ?, ?, ?)",
    [name, phone, date, time, people]
  );
  res.json({ message: "Reservation added successfully" });
});

app.delete("/api/reservations/:id", async (req, res) => {
  await db.run("DELETE FROM reservations WHERE id = ?", [req.params.id]);
  res.json({ message: "Reservation deleted" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
