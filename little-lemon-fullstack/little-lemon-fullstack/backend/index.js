const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbFile = path.join(__dirname, 'data.db');
const db = new sqlite3.Database(dbFile);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    date TEXT,
    time TEXT,
    guests INTEGER
  )`);
});

app.get('/api/reservations', (req, res) => {
  db.all('SELECT * FROM reservations ORDER BY id DESC', (err, rows) => {
    if(err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/reservations', (req, res) => {
  const { name, date, time, guests } = req.body;
  db.run('INSERT INTO reservations (name,date,time,guests) VALUES (?,?,?,?)',
    [name,date,time,guests],
    function(err) {
      if(err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, date, time, guests });
    });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Backend listening on', PORT));