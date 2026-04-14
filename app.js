const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: process.env.DB_HOST || "mysql-3fd1493-jessielbongcales22-af4e.e.aivencloud.com",
  user: process.env.DB_USER || "avnadmin",
  password: process.env.DB_PASSWORD || "AVNS_4AUgpMtGwcreaKls0O1",
  database: process.env.DB_NAME || "defaultdb",
  port: Number(process.env.DB_PORT) || 10828,
  ssl: {
    rejectUnauthorized: false
  }
});

app.get("/", (req, res) => {
  db.query("SELECT NOW()", (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Database connection failed: " + err.message);
    }

    res.send("Database Connected Successfully: " + result[0]["NOW()"]);
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
