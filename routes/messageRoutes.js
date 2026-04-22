// const express = require("express");
// const router = express.Router();
// const Message = require("../models/Message");

// // ======================
// // 🔥 SEND MESSAGE
// // ======================
// const Notification = require("../models/Notification");

// router.post("/send", async (req, res) => {
//   try {
    
//     const { senderId, receiverId, text, senderName } = req.body;

//     const message = new Message({
//       senderId,
//       receiverId,
//       text,
//     });

//     await message.save();

//     // 🔥 CREATE NOTIFICATION
//     await Notification.create({
//       userId: receiverId,
//       senderId,
//       type: "message",
//       message: "You received a new message",
//     });

//     res.json(message);

//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// });

// // ======================
// // 🔥 GET CONVERSATION
// // ======================
// router.get("/:user1/:user2", async (req, res) => {
//   try {
//     const messages = await Message.find({
//       $or: [
//         { senderId: req.params.user1, receiverId: req.params.user2 },
//         { senderId: req.params.user2, receiverId: req.params.user1 },
//       ],
//     }).sort({ createdAt: 1 });

//     res.json(messages);

//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// });


// // 🔥 GET CHAT LIST (CONVERSATIONS)
// router.get("/chat-list/:userId", async (req, res) => {
//   try {
//     const userId = req.params.userId;

//     // find all messages involving this user
//     const messages = await Message.find({
//       $or: [{ senderId: userId }, { receiverId: userId }],
//     }).sort({ createdAt: -1 });

//     const chatMap = new Map();

//     messages.forEach((msg) => {
//       const otherUser =
//         msg.senderId === userId ? msg.receiverId : msg.senderId;

//       // store latest message only
//       if (!chatMap.has(otherUser)) {
//         chatMap.set(otherUser, msg);
//       }
//     });

//     res.json(Array.from(chatMap.entries()));

//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// });

// module.exports = router;


// const express = require("express");
// const router = express.Router();

// const Message = require("../models/Message");
// const Notification = require("../models/Notification");

// // ======================
// // 🔥 SEND MESSAGE
// // ======================
// router.post("/send", async (req, res) => {
//   try {
//     const { senderId, receiverId, text, senderName } = req.body;

//     if (!senderId || !receiverId || !text) {
//       return res.status(400).json("Missing fields");
//     }

//     const message = new Message({
//       senderId,
//       receiverId,
//       text,
//       senderName: senderName || "User",
//     });

//     await message.save();

//     // 🔔 CREATE NOTIFICATION
//     if (senderId !== receiverId) {
//       await Notification.create({
//         userId: receiverId,
//         senderId,
//         senderName: senderName || "User",
//         type: "message",
//         message: `${senderName || "Someone"} sent you a message`,
//       });
//     }

//     res.json(message);

//   } catch (error) {
//     console.log("SEND MESSAGE ERROR:", error);
//     res.status(500).json(error.message);
//   }
// });


// // ======================
// // 🔥 GET CONVERSATION
// // ======================
// router.get("/:user1/:user2", async (req, res) => {
//   try {
//     const messages = await Message.find({
//       $or: [
//         { senderId: req.params.user1, receiverId: req.params.user2 },
//         { senderId: req.params.user2, receiverId: req.params.user1 },
//       ],
//     }).sort({ createdAt: 1 });

//     res.json(messages);

//   } catch (error) {
//     console.log("GET CHAT ERROR:", error);
//     res.status(500).json(error.message);
//   }
// });


// // ======================
// // 🔥 GET CHAT LIST (LATEST CONVERSATIONS)
// // ======================
// router.get("/chat-list/:userId", async (req, res) => {
//   try {
//     const userId = req.params.userId;

//     // get all messages involving this user
//     const messages = await Message.find({
//       $or: [
//         { senderId: userId },
//         { receiverId: userId }
//       ]
//     }).sort({ createdAt: -1 });

//     const chatMap = new Map();

//     messages.forEach((msg) => {
//       const otherUser =
//         msg.senderId === userId
//           ? msg.receiverId
//           : msg.senderId;

//       // store only latest message per user
//       if (!chatMap.has(otherUser)) {
//         chatMap.set(otherUser, msg);
//       }
//     });

//     // convert map → array
//     const chatList = Array.from(chatMap.entries());

//     res.json(chatList);

//   } catch (error) {
//     console.log("CHAT LIST ERROR:", error);
//     res.status(500).json(error.message);
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

const Message = require("../models/Message");
const Notification = require("../models/Notification");

// ======================
// 🔥 SEND MESSAGE
// ======================
router.post("/send", async (req, res) => {
  try {
    const { senderId, receiverId, text, senderName, receiverName } = req.body;

    if (!senderId || !receiverId || !text) {
      return res.status(400).json("Missing fields");
    }

    const message = new Message({
      senderId,
      receiverId,
      text,
      senderName,
      receiverName,
    });

    await message.save();

    // 🔔 NOTIFICATION
    if (senderId !== receiverId) {
      await Notification.create({
        userId: receiverId,
        senderId,
        senderName,
        type: "message",
        message: `${senderName} sent you a message`,
      });
    }

    res.json(message);

  } catch (error) {
    console.log("SEND ERROR:", error);
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 GET CHAT (2 USERS)
// ======================
router.get("/:user1/:user2", async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.user1, receiverId: req.params.user2 },
        { senderId: req.params.user2, receiverId: req.params.user1 },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {
    console.log("GET CHAT ERROR:", error);
    res.status(500).json(error.message);
  }
});

// ======================
// 🔥 CHAT LIST
// ======================
router.get("/chat-list/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const messages = await Message.find({
      $or: [
        { senderId: userId },
        { receiverId: userId }
      ]
    }).sort({ createdAt: -1 });

    const chatMap = new Map();

    messages.forEach((msg) => {
      const otherUser =
        msg.senderId === userId
          ? msg.receiverId
          : msg.senderId;

      if (!chatMap.has(otherUser)) {
        chatMap.set(otherUser, msg);
      }
    });

    res.json(Array.from(chatMap.entries()));

  } catch (error) {
    console.log("CHAT LIST ERROR:", error);
    res.status(500).json(error.message);
  }
});

module.exports = router;