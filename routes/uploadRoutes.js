const express = require("express");
const router = express.Router();
const multer = require("multer");
const User = require("../models/User");

// ======================
// 🔥 STORAGE CONFIG
// ======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ======================
// 🔥 UPLOAD POST IMAGE (IMPORTANT: KEEP FIRST)
// ======================
router.post("/post", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imagePath = req.file.path;

    res.json({
      message: "Post image uploaded",
      filePath: imagePath,
    });

  } catch (error) {
    console.log("POST UPLOAD ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// ======================
// 🔥 UPLOAD PROFILE PIC
// ======================
router.post("/:userId", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imagePath = req.file.path;

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { profilePic: imagePath },
      { new: true }
    );

    res.json({
      message: "Profile updated",
      user,
    });

  } catch (error) {
    console.log("PROFILE UPLOAD ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;