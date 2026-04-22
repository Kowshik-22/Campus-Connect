const mongoose = require("mongoose");

const lostItemSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    type: String,
    location: String,

    userId: String,
    userName: String,
    contact: String,

    image: { type: String, default: "" }, // 🔥 NEW

    isResolved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LostItem", lostItemSchema);