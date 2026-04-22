const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");

// 🔥 GET MY NOTIFICATIONS
router.get("/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// 🔥 GET UNREAD COUNT
router.get("/count/:userId", async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      userId: req.params.userId,
      isRead: false,
    });

    res.json({ count });
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// 🔥 MARK ALL AS READ
router.put("/read/:userId", async (req, res) => {
  try {
    await Notification.updateMany(
      { userId: req.params.userId },
      { isRead: true }
    );

    res.json("Marked as read");
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;