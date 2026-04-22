const express = require("express");
const router = express.Router();
const LostItem = require("../models/LostItem");

// 🔥 CREATE POST
router.post("/create", async (req, res) => {
  try {
    const item = new LostItem({
      ...req.body,
      image: req.body.image || "",
    });

    await item.save();
    res.json(item);

  } catch (err) {
    res.status(500).json(err.message);
  }
});

// 🔥 GET ALL
router.get("/all", async (req, res) => {
  try {
    const items = await LostItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// 🔥 DELETE
router.delete("/:id", async (req, res) => {
  try {
    await LostItem.findByIdAndDelete(req.params.id);
    res.json("Deleted");
  } catch (err) {
    res.status(500).json(err.message);
  }
});


// 🔥 MARK AS RESOLVED
router.put("/resolve/:id", async (req, res) => {
  try {
    const item = await LostItem.findById(req.params.id);

    item.isResolved = true;

    await item.save();

    res.json(item);

  } catch (err) {
    res.status(500).json(err.message);
  }
});


module.exports = router;