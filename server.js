// Express framework-ünü daxil edirik
const express = require('express');

// SQLite database kitabxanası
const sqlite3 = require('sqlite3').verbose();

// Frontend ilə backend arasında əlaqəyə icazə verir (CORS)
const cors = require('cors');

// JSON request-ləri oxumaq üçün
const bodyParser = require('body-parser');

// Express app yaradırıq
const app = express();

// Port təyin edirik
const PORT = 5000;

// CORS aktiv edirik (frontend-dən request gəlsin deyə)
app.use(cors());

// JSON datanı parse etmək üçün middleware
app.use(bodyParser.json());

// SQLite database yaradırıq (əgər yoxdursa yaradılacaq)
const db = new sqlite3.Database('./database.db');

// Users cədvəlini yaradırıq (əgər mövcud deyilsə)
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, /* unikal ID */
    name TEXT,     /* istifadəçi adı */
    email TEXT,    /* email */
    password TEXT  /* şifrə */
  )
`);

// Register endpoint (POST request)
app.post('/register', (req, res) => {

  // Frontend-dən gələn datanı götürürük
  const { name, email, password } = req.body;

  // Əgər hər hansı boşdursa
  if (!name || !email || !password) {
    return res.json({ message: "Xanalar bosdur" });
  }

  // SQL sorğusu (user əlavə etmək üçün) - TEHLUKESIZ
  const sql = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;

  // Database-ə yazırıq
  db.run(sql, [name, email, password], function (err) {

    // Əgər xəta baş verərsə
    if (err) {
      console.log(err);
      return res.json({ message: "Xeta bas verdi" });
    }

    // Uğurlu olduqda cavab qaytarırıq
    res.json({ message: "Qeydiyyat oldu" });
  });
});


/* TEHLUKELI VERSIYA (SQL INJECTION)

app.post('/register-unsafe', (req, res) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ message: "Xanalar bosdur" });
  }

  //  TEHLUKELI: Istifadeci inputu birbasa SQL-e daxil edilir
  const sql = `INSERT INTO users (name, email, password) 
               VALUES ('${name}', '${email}', '${password}')`;

  db.run(sql, function (err) {

    if (err) {
      console.log(err);
      return res.json({ message: "Xeta bas verdi" });
    }

    res.json({ message: "Qeydiyyat oldu" });
  });
});
*/

// Serveri işə salırıq
app.listen(PORT, () => {
  console.log("Server isleyir: http://localhost:5000");
});
