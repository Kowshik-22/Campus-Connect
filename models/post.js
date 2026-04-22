// const mongoose = require("mongoose");

// // ======================
// // 🔥 COMMENT SCHEMA
// // ======================
// const commentSchema = new mongoose.Schema({
//   userId: String,
//   userName: String,
//   text: String,
//   createdAt: { type: Date, default: Date.now }
// });

// // ======================
// // 🔥 POST SCHEMA
// // ======================
// const postSchema = new mongoose.Schema(
//   {
//     content: String,

//     userId: String,
//     userName: String,

//     // 🔥 PROFILE DATA (for fast UI rendering)
//     userProfilePic: String,
//     userAvatar: String,

//     // 🔥 NEW: IMAGE FIELD (IMPORTANT)
//     image: String,

//     // 🔥 INTERACTIONS
//     likes: [String],

//     comments: [commentSchema],
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Post", postSchema);


const mongoose = require("mongoose");

// ======================
// 🔥 COMMENT SCHEMA
// ======================
const commentSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    default: "Anonymous",
  },
  text: {
    type: String,
    required: true,
  },

  // 🔥 ANONYMOUS COMMENT SUPPORT
  isAnonymous: {
    type: Boolean,
    default: false,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});


// ======================
// 🔥 POST SCHEMA
// ======================
const postSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },

    userId: {
      type: String,
      required: true,
    },

    userName: {
      type: String,
      default: "Anonymous",
    },

    // 🔥 MAIN FEATURE
    isAnonymous: {
      type: Boolean,
      default: false,
    },

    // 🔥 PROFILE SUPPORT (future use)
    userProfilePic: {
      type: String,
      default: "",
    },

    // 🔥 ENGAGEMENT
    likes: {
      type: [String],
      default: [],
    },

    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  { timestamps: true }
);


// ======================
// 🔥 EXPORT
// ======================
module.exports = mongoose.model("Post", postSchema);