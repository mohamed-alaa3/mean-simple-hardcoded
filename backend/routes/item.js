const express = require("express");
const router = express.Router();
const Item = require("../models/item");

// GET all items
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().lean();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
