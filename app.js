const express = require("express");
const mysql = require("mysql2");

const app = express();

// Use createPool instead of createConnection for better reliability on cloud platforms
const db = mysql.createPool({
  host: process.env.DB_HOST || "mysql-3fd1493-jessielbongcales22-af4e.e.aivencloud.com",
  user: process.env.DB_USER || "avnadmin",
  password: process.env.DB_PASSWORD || "AVNS_4AUgpMtGwcreaKls0O1",
  database: process.env.DB_NAME || "defaultdb",
  port: Number(process.env.DB_PORT) || 10828,
  ssl: {
    rejectUnauthorized: false
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get("/", (req, res) => {
  // Using the pool to execute the query [cite: 102]
  db.query("SELECT NOW()", (err, result) => {
    if (err) {
      console.error("Database error:", err);
      // Helpful for debugging during Part 6 [cite: 140, 159]
      return res.status(500).send("Database connection failed: " + err.message);
    }

    // Displays the success message required for the activity [cite: 146]
    res.send("Database Connected Successfully: " + result[0]["NOW()"]);
  });
});

// Port configuration for Render deployment [cite: 103, 160]
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});