const express = require("express");
const {
  createContact,
  getContacts,
  deleteContact,
  markAsRead,
} = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createContact);
router.get("/", protect, getContacts);
router.delete("/:id", protect, deleteContact);
router.put("/:id/read", protect, markAsRead);

module.exports = router;
