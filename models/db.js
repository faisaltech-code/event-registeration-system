const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./event.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

/* USERS TABLE */
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'user'
)
`);

/* EVENTS TABLE */
db.run(`
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  date TEXT,
  location TEXT
)
`);

/* REGISTRATIONS TABLE */
db.run(`
CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  eventId INTEGER,
  FOREIGN KEY(userId) REFERENCES users(id),
  FOREIGN KEY(eventId) REFERENCES events(id)
)
`);

module.exports = db;