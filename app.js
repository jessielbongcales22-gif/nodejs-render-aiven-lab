const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "mysql-3fd1493-jessielbongcales22-af4e.e.aivencloud.com",
  user: "avnadmin",
  password: "AVNS_4AUgpMtGwcreaKls0O1",
  database: "defaultdb",
  port: "10828"
});

app.get("/", (req, res) => {
  db.query("SELECT NOW()", (err, result) => {
    if(err) throw err;
    res.send("Database Connected Successfully: " + result[0]["NOW()"]);
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
