const express = require("express");

const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
} = require("../controllers/eventController");

const {
  verifyToken,
  isAdmin,
} = require("../middleware/authMiddleware");

/* PUBLIC */
router.get("/", getEvents);
router.get("/:id", getEventById);

/* ADMIN */
router.post(
  "/",
  verifyToken,
  isAdmin,
  createEvent
);

module.exports = router;