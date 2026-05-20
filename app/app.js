const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

function checkDatabaseConnection() {
  db.getConnection((err, connection) => {
    if (err) {
      console.log("Waiting for MySQL...");
      setTimeout(checkDatabaseConnection, 5000);
    } else {
      console.log("Connected to MySQL");
      connection.release();

      db.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          email VARCHAR(100)
        )
      `);

      // Tambahkan data default otomatis
      db.query(
        "INSERT INTO users (name, email) SELECT ?, ? WHERE NOT EXISTS (SELECT * FROM users)",
        ["I Komang Wahyu Kurniawan", "komang@gmail.com"],
      );
    }
  });
}

checkDatabaseConnection();

// GET USERS
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
});

// POST USER
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User added",
        id: result.insertId,
      });
    },
  );
});

// UPDATE USER
app.put("/users/:id", (req, res) => {
  const { name, email } = req.body;

  db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User updated",
      });
    },
  );
});

// DELETE USER
app.delete("/users/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: "User deleted",
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
