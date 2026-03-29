const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 5000;
app.use(cors());
app.use(bodyParser.json());
const db = new sqlite3.Database('./database.db');
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    password TEXT
  )
`);
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ message: "Xanalar bosdur" });
  }
  const sql = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;

  db.run(sql, [name, email, password], function (err) {
    if (err) {
      console.log(err);
      return res.json({ message: "Xeta bas verdi" });
    }

    res.json({ message: "Qeydiyyat oldu" });
  });
});
app.listen(PORT, () => {
  console.log("Server isleyir: http://localhost:5000");
});