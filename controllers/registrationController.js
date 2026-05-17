const db = require("../models/db");

/* REGISTER EVENT */
exports.registerEvent = (req, res) => {
  const userId = req.user.id;
  const { eventId } = req.body;

  db.run(
    `INSERT INTO registrations(userId,eventId)
     VALUES(?,?)`,
    [userId, eventId],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Registered successfully",
      });
    }
  );
};

/* VIEW MY REGISTRATIONS */
exports.myRegistrations = (req, res) => {
  const userId = req.user.id;

  db.all(
    `
    SELECT registrations.id,eventId,title,date
    FROM registrations
    JOIN events
    ON registrations.eventId = events.id
    WHERE userId = ?
    `,
    [userId],
    (err, rows) => {
      res.json(rows);
    }
  );
};

/* CANCEL REGISTRATION */
exports.cancelRegistration = (req, res) => {
  db.run(
    `DELETE FROM registrations WHERE id = ?`,
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
        message: "Registration cancelled",
      });
    }
  );
};