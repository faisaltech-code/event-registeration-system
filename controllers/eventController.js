const db = require("../models/db");

/* CREATE EVENT */
exports.createEvent = (req, res) => {
  const { title, description, date, location } = req.body;

  db.run(
    `INSERT INTO events(title,description,date,location)
     VALUES(?,?,?,?)`,
    [title, description, date, location],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Event created",
      });
    }
  );
};

/* GET ALL EVENTS */
exports.getEvents = (req, res) => {
  db.all(`SELECT * FROM events`, [], (err, rows) => {
    res.json(rows);
  });
};

/* GET EVENT DETAILS */
exports.getEventById = (req, res) => {
  db.get(
    `SELECT * FROM events WHERE id = ?`,
    [req.params.id],
    (err, row) => {
      if (!row) {
        return res.status(404).json({
          message: "Event not found",
        });
      }

      res.json(row);
    }
  );
};