// const express = require("express");
// const router = express.Router();
// const Post = require("../models/Post");
// const Notification = require("../models/Notification");

// // CREATE POST
// router.post("/create", async (req, res) => {
//   try {
//     const post = new Post({
//       ...req.body,
//       likes: [],
//       comments: [],
//     });

//     await post.save();
//     res.json(post);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET POSTS
// router.get("/all", async (req, res) => {
//   try {
//     const posts = await Post.find().sort({ createdAt: -1 });
//     res.json(posts);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // DELETE POST
// router.delete("/:id", async (req, res) => {
//   try {
//     await Post.findByIdAndDelete(req.params.id);
//     res.json({ message: "Deleted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 🔥 LIKE / UNLIKE + NOTIFICATION
// router.put("/like/:id", async (req, res) => {
//   try {
//     const { userId, userName } = req.body;

//     const post = await Post.findById(req.params.id);

//     if (!post.likes) post.likes = [];

//     if (post.likes.includes(userId)) {
//       post.likes = post.likes.filter((id) => id !== userId);
//     } else {
//       post.likes.push(userId);

//       // 🔥 CREATE NOTIFICATION (ONLY IF NOT YOUR POST)
//       if (post.userId !== userId) {
//         await Notification.create({
//           userId: post.userId,
//           senderId: userId,
//           senderName: userName,
//           type: "like",
//           postId: post._id,
//           message: `${userName} liked your post`,
//         });
//       }
//     }

//     await post.save();
//     res.json(post);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 🔥 COMMENT + NOTIFICATION
// router.put("/comment/:id", async (req, res) => {
//   try {
//     const { userId, userName, text } = req.body;

//     const post = await Post.findById(req.params.id);

//     if (!post.comments) post.comments = [];

//     post.comments.push({
//       userId,
//       userName,
//       text,
//       createdAt: new Date(),
//     });

//     // 🔥 CREATE NOTIFICATION
//     if (post.userId !== userId) {
//       await Notification.create({
//         userId: post.userId,
//         senderId: userId,
//         senderName: userName,
//         type: "comment",
//         postId: post._id,
//         message: `${userName} commented on your post`,
//       });
//     }

//     await post.save();
//     res.json(post);

//   } catch (err) {
//     console.log("COMMENT ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const Notification = require("../models/Notification");


// ======================
// 🔥 CREATE POST
// ======================
router.post("/create", async (req, res) => {
  try {
    const {
      content,
      userId,
      userName,
      isAnonymous,
      userProfilePic,
    } = req.body;

    const post = new Post({
      content,
      userId,
      userName: isAnonymous ? "Anonymous" : userName,
      isAnonymous: isAnonymous || false,
      userProfilePic: isAnonymous ? "" : userProfilePic || "",
      likes: [],
      comments: [],
    });

    await post.save();
    res.json(post);

  } catch (err) {
    console.log("CREATE POST ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// 🔥 GET ALL POSTS
// ======================
router.get("/all", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.log("GET POSTS ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// 🔥 DELETE POST
// ======================
router.delete("/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// ❤️ LIKE / UNLIKE
// ======================
router.put("/like/:id", async (req, res) => {
  try {
    const { userId, userName } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post.likes) post.likes = [];

    if (post.likes.includes(userId)) {
      post.likes = post.likes.filter((id) => id !== userId);
    } else {
      post.likes.push(userId);

      // 🔔 NOTIFICATION (avoid self-like)
      if (post.userId !== userId) {
        await Notification.create({
          userId: post.userId,
          senderId: userId,
          senderName: userName,
          type: "like",
          postId: post._id,
          message: `${userName} liked your post`,
        });
      }
    }

    await post.save();
    res.json(post);

  } catch (err) {
    console.log("LIKE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// 💬 COMMENT
// ======================
router.put("/comment/:id", async (req, res) => {
  try {
    const { userId, userName, text, isAnonymous } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post.comments) post.comments = [];

    const comment = {
      userId,
      userName: isAnonymous ? "Anonymous" : userName,
      text,
      isAnonymous: isAnonymous || false,
      createdAt: new Date(),
    };

    post.comments.push(comment);

    // 🔔 NOTIFICATION (avoid self-comment)
    if (post.userId !== userId) {
      await Notification.create({
        userId: post.userId,
        senderId: userId,
        senderName: isAnonymous ? "Anonymous" : userName,
        type: "comment",
        postId: post._id,
        message: `${isAnonymous ? "Someone" : userName} commented on your post`,
      });
    }

    await post.save();
    res.json(post);

  } catch (err) {
    console.log("COMMENT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


// ======================
// 🚀 EXPORT
// ======================
module.exports = router;