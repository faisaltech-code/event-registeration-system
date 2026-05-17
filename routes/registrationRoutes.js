const express = require("express");

const router = express.Router();

const {
  registerEvent,
  myRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");

const {
  verifyToken,
} = require("../middleware/authMiddleware");

router.post(
  "/",
  verifyToken,
  registerEvent
);

router.get(
  "/my",
  verifyToken,
  myRegistrations
);

router.delete(
  "/:id",
  verifyToken,
  cancelRegistration
);

module.exports = router;