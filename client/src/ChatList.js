// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function ChatList() {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState(""); // 🔥 NEW
//   const navigate = useNavigate();

//   const currentUser = JSON.parse(localStorage.getItem("user"));

//   // ======================
//   // 🔥 FETCH USERS
//   // ======================
//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:5000/api/users/search?q="
//       );

//       const filtered = res.data.filter(
//         (u) => u._id !== currentUser._id
//       );

//       setUsers(filtered);

//     } catch (error) {
//       console.log(error);
//     }
//   };

// const fetchChats = async () => {
//   try {
//     const res = await axios.get(
//       `http://localhost:5000/api/messages/chat-list/${currentUser._id}`
//     );

//     setUsers(res.data);

//   } catch (error) {
//     console.log(error);
//   }
// };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // ======================
//   // 🔥 FILTER USERS (SEARCH)
//   // ======================
//   const filteredUsers = users.filter((u) =>
//     u.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <div className="max-w-xl mx-auto">

//         {/* HEADER */}
//         <h2 className="text-xl font-semibold mb-4">
//           Chats 💬
//         </h2>

//         {/* 🔥 SEARCH BAR */}
//         <input
//           type="text"
//           placeholder="Search users..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full p-3 mb-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
//         />

//         {/* USERS LIST */}
//         {filteredUsers.length === 0 ? (
//           <p className="text-gray-500 text-center">
//             No users found 😕
//           </p>
//         ) : (
//           filteredUsers.map((user) => (
//             <div
//               key={user._id}
//               onClick={() => navigate(`/chat/${user._id}`)}
//               className="bg-white p-4 mb-3 rounded-xl shadow cursor-pointer hover:scale-[1.02] transition"
//             >
//               <p className="font-semibold">{user.name}</p>
//               <p className="text-sm text-gray-500">
//                 {user.email}
//               </p>
//             </div>
//           ))
//         )}

//       </div>
//     </div>
//   );
// }

// export default ChatList;

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ChatList() {
  const [chats, setChats] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("user"));

  // ======================
  // 🔥 FETCH CHAT LIST
  // ======================
  const fetchChats = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:5000/api/messages/chat-list/${currentUser._id}`
      // );
      const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/messages/chat-list/${currentUser._id}`
);

      setChats(res.data || []);

    } catch (error) {
      console.log("CHAT ERROR:", error);
    }
  };

  // ======================
  // 🔥 FETCH ALL USERS (fallback)
  // ======================
  const fetchUsers = async () => {
    try {
      // const res = await axios.get(
      //   "http://localhost:5000/api/users/search?q="
      // );
      const res = await axios.get(
  "https://campus-connect-backend-uq59.onrender.com/api/users/search?q="
);

      const filtered = res.data.filter(
        (u) => u._id !== currentUser._id
      );

      setAllUsers(filtered);

    } catch (error) {
      console.log("USER ERROR:", error);
    }
  };

  useEffect(() => {
    fetchChats();
    fetchUsers();
  }, []);

  // ======================
  // 🔥 SMART TIME
  // ======================
  const formatTime = (date) => {
    const d = new Date(date);
    const now = new Date();

    const isToday =
      d.getDate() === now.getDate() &&
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear();

    if (isToday) {
      return d.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    return d.toLocaleDateString("en-GB");
  };

  // ======================
  // 🔥 SEARCH FILTER
  // ======================
  const filteredUsers =
    chats.length > 0
      ? chats.filter(([userId, msg]) =>
          (msg.senderName || "")
            .toLowerCase()
            .includes(search.toLowerCase())
        )
      : allUsers.filter((u) =>
          u.name.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto">

        <h2 className="text-xl font-semibold mb-4">
          Chats 💬
        </h2>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search chats..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 mb-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* 🔥 IF CHAT EXISTS */}
        {chats.length > 0 ? (

          filteredUsers.map(([userId, msg]) => (
            <div
              key={userId}
              onClick={() => navigate(`/chat/${userId}`)}
              className="bg-white p-4 mb-3 rounded-xl shadow cursor-pointer hover:scale-[1.02]"
            >
              <p className="font-semibold">
                {msg.senderName || "User"}
              </p>

              <p className="text-sm text-gray-500">
                {msg.text}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {formatTime(msg.createdAt)}
              </p>
            </div>
          ))

        ) : (

          // 🔥 FALLBACK → SHOW ALL USERS
          filteredUsers.map((u) => (
            <div
              key={u._id}
              onClick={() => navigate(`/chat/${u._id}`)}
              className="bg-white p-4 mb-3 rounded-xl shadow cursor-pointer hover:scale-[1.02]"
            >
              <p className="font-semibold">{u.name}</p>
              <p className="text-sm text-gray-500">{u.email}</p>
            </div>
          ))

        )}

        {filteredUsers.length === 0 && (
          <p className="text-gray-500 text-center">
            No chats found 😕
          </p>
        )}

      </div>
    </div>
  );
}

export default ChatList;