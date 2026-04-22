const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ======================
    // 🔥 BASIC INFO
    // ======================
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    // ======================
    // 🔥 PROFILE
    // ======================
    profilePic: {
      type: String,
      default: "",
    },

    avatar: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    // ======================
    // 🔥 SOCIAL GRAPH
    // ======================
    followers: {
      type: [String],
      default: [],
    },

    following: {
      type: [String],
      default: [],
    },

    // ======================
    // 🔥 OTP (FOR PASSWORD RESET)
    // ======================
    otp: {
      type: String,
      default: null,
    },

    otpExpiry: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);