import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // ======================
  // 🔥 FETCH NOTIFICATIONS
  // ======================
  // const fetchNotifications = async () => {
  //   try {
  //     const res = await axios.get(
  //       `http://localhost:5000/api/notifications/${user._id}`
  //     );

  //     setNotifications(res.data || []);

  //   } catch (error) {
  //     console.log("FETCH ERROR:", error);
  //   }
  // };

  const fetchNotifications = async () => {
  try {
    const res = await axios.get(
      `https://campus-connect-backend-uq59.onrender.com/api/notifications/${user._id}`
    );

    setNotifications(res.data || []);

  } catch (error) {
    console.log("FETCH ERROR:", error);
  }
};

  // ======================
  // 🔥 MARK AS READ
  // ======================
  // const markAsRead = async () => {
  //   try {
  //     await axios.put(
  //       `http://localhost:5000/api/notifications/read/${user._id}`
  //     );
  //   } catch (error) {
  //     console.log("READ ERROR:", error);
  //   }
  // };

  const markAsRead = async () => {
  try {
    await axios.put(
      `https://campus-connect-backend-uq59.onrender.com/api/notifications/read/${user._id}`
    );
  } catch (error) {
    console.log("READ ERROR:", error);
  }
};

  // ======================
  // 🔥 HANDLE CLICK
  // ======================
  const handleClick = (n) => {
    if (n.type === "message") {
      navigate(`/chat/${n.senderId}`);
    }

    if (n.type === "follow") {
      navigate(`/user/${n.senderId}`);
    }

    if (n.type === "like" || n.type === "comment") {
      navigate(`/dashboard`);
    }
  };

  // ======================
  // 🔥 LOAD DATA
  // ======================
  useEffect(() => {
    if (!user?._id) return;

    fetchNotifications();
    markAsRead();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-lg"
          >
            ←
          </button>

          <h2 className="text-xl font-semibold">
            Notifications 🔔
          </h2>
        </div>

        {/* EMPTY */}
        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center">
            No notifications yet 😴
          </p>
        ) : (
          notifications.map((n) => (

            <div
              key={n._id}
              onClick={() => handleClick(n)}
              className="bg-white p-4 mb-3 rounded-xl shadow cursor-pointer hover:scale-[1.02] transition"
            >

              {/* 🔥 TYPE BASED MESSAGE */}
              <p className="text-gray-800">

                {/* {n.type === "message" && "💬 New message received"} */}
                {n.message}

                {n.type === "follow" &&
                  `${n.senderName} started following you`}

                {n.type === "like" &&
                  `${n.senderName} liked your post`}

                {n.type === "comment" &&
                  `${n.senderName} commented on your post`}

                {!n.type && n.message}

              </p>

              {/* TIME */}
              <p className="text-xs text-gray-400 mt-1">
                {new Date(n.createdAt).toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>

            </div>

          ))
        )}

      </div>
    </div>
  );
}

export default Notifications;