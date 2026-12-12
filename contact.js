const express = require("express");
const Message = require("../models/Message");

const router = express.Router();

// POST /api/contact  -> save a message from the contact form
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  // basic validation so we never store empty messages
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all fields" });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email" });
  }

  try {
    await Message.create({ name, email, message });
    res.status(201).json({ message: "Thanks! I will get back to you soon." });
  } catch (err) {
    res.status(500).json({ error: "Could not send message" });
  }
});

module.exports = router;
