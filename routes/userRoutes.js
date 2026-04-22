const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Notification = require("../models/Notification");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

// ======================
// 🔥 SEARCH USERS (KEEP FIRST)
// ======================
router.get("/search", async (req, res) => {
  try {
    const q = req.query.q;

    const users = await User.find({
      name: { $regex: q, $options: "i" },
    });

    res.json(users);

  } catch (error) {
    console.log("SEARCH ERROR:", error);
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 GET USER BY ID
// ======================
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 REGISTER
// ======================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json("User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      profilePic: "",
      avatar: "",
      followers: [],
      following: [],
    });

    await user.save();

    res.json("User registered successfully");

  } catch (error) {
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 LOGIN
// ======================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json("Invalid password");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profilePic: user.profilePic || "",
        avatar: user.avatar || "",
        followers: user.followers || [],
        following: user.following || [],
      },
    });

  } catch (error) {
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 FOLLOW / UNFOLLOW + NOTIFICATION
// ======================
router.put("/follow/:id", async (req, res) => {
  try {
    const { userId } = req.body;

    if (userId === req.params.id)
      return res.status(400).json("You can't follow yourself");

    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(userId);

    if (!user.followers) user.followers = [];
    if (!currentUser.following) currentUser.following = [];

    if (!user.followers.includes(userId)) {
      user.followers.push(userId);
      currentUser.following.push(req.params.id);

      await user.save();
      await currentUser.save();

      // 🔥 NOTIFICATION (ONLY IF NOT SELF)
      if (req.params.id !== userId) {
        await Notification.create({
          userId: req.params.id,
          senderId: userId,
          senderName: currentUser.name,
          type: "follow",
          message: `${currentUser.name} started following you`,
        });
      }

      res.json("Followed");

    } else {
      user.followers = user.followers.filter(id => id !== userId);
      currentUser.following = currentUser.following.filter(
        id => id !== req.params.id
      );

      await user.save();
      await currentUser.save();

      res.json("Unfollowed");
    }

  } catch (error) {
    console.log("FOLLOW ERROR:", error);
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 SEND OTP
// ======================
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;
    await user.save();

    console.log("OTP:", otp);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset OTP",
      text: `Your OTP is: ${otp}`,
    });

    res.json("OTP sent successfully");

  } catch (error) {
    console.log("OTP ERROR:", error);
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 RESET PASSWORD
// ======================
router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    if (user.otp !== otp)
      return res.status(400).json("Invalid OTP");

    if (Date.now() > user.otpExpiry)
      return res.status(400).json("OTP expired");

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json("Password reset successful");

  } catch (error) {
    res.status(500).json(error.message);
  }
});


// UPDATE USER (BIO)
router.put("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(user);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;