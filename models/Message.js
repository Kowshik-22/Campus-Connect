// const mongoose = require("mongoose");

// const messageSchema = new mongoose.Schema(
//   {
//     senderId: String,
//     receiverId: String,
//     text: String,
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Message", messageSchema);

const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    senderId: String,
    senderName: String,      // ✅ NEW
    receiverId: String,
    receiverName: String,    // ✅ NEW
    text: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);