const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// 🔥 create app FIRST
const app = express();

// 🔥 middleware
app.use(cors());
app.use(express.json());

// 🔥 routes
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// 🔥 test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 🔥 database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error:", err));

// 🔥 PORT
const PORT = process.env.PORT || 5000;

// 🔥 start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const uploadRoutes = require("./routes/uploadRoutes");
app.use("/api/upload", uploadRoutes);

// serve images
app.use("/uploads", express.static("uploads"));


const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);


const messageRoutes = require("./routes/messageRoutes");
app.use("/api/messages", messageRoutes);


const lostRoutes = require("./routes/lostRoutes");
app.use("/api/lost", lostRoutes);