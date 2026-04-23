// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// function Chat() {
//   const { id } = useParams(); // receiverId
//   const user = JSON.parse(localStorage.getItem("user"));

//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");

//   // ======================
//   // 🔥 SMART TIME FORMAT
//   // ======================
//   const formatTime = (date) => {
//     const d = new Date(date);
//     const now = new Date();

//     const isToday =
//       d.getDate() === now.getDate() &&
//       d.getMonth() === now.getMonth() &&
//       d.getFullYear() === now.getFullYear();

//     if (isToday) {
//       return d.toLocaleTimeString("en-GB", {
//         hour: "2-digit",
//         minute: "2-digit",
//       });
//     }

//     return d.toLocaleDateString("en-GB");
//   };

//   // ======================
//   // 🔥 FETCH MESSAGES
//   // ======================
//   const fetchMessages = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/messages/${user._id}/${id}`
//       );
//       setMessages(res.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ======================
//   // 🔥 SEND MESSAGE
//   // ======================
// //   const handleSend = async () => {
// //     if (!text.trim()) return;

// //     try {
// //       await axios.post("http://localhost:5000/api/messages/send", {
// //         senderId: user._id,
// //         senderName: user.name,
// //         receiverId: id,
// //         text,
// //       });

// //       setText("");
// //       fetchMessages();

// //     } catch (error) {
// //       console.log(error);
// //     }
// //   };

// const handleSend = async () => {
//   if (!text.trim()) return;

//   try {
//     await axios.post("http://localhost:5000/api/messages/send", {
//       senderId: user._id,
//       senderName: user.name,      // ✅ ADD
//       receiverId: id,
//       receiverName: receiverName, // ✅ ADD
//       text,
//     });

//     setText("");
//     fetchMessages();

//   } catch (error) {
//     console.log(error);
//   }
// };
//   useEffect(() => {
//     fetchMessages();

//     // 🔥 OPTIONAL AUTO REFRESH
//     const interval = setInterval(fetchMessages, 3000);

//     return () => clearInterval(interval);

//   }, [id]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <div className="max-w-xl mx-auto bg-white p-4 rounded shadow">

//         <h2 className="text-lg font-semibold mb-4">
//           Chat 💬
//         </h2>

//         {/* 🔥 MESSAGES */}
//         <div className="h-80 overflow-y-auto mb-4 border p-2 rounded">

//           {messages.map((m) => (
//             <div
//               key={m._id}
//               className={
//                 m.senderId === user._id
//                   ? "text-right"
//                   : "text-left"
//               }
//             >
//               <div className="inline-block bg-gray-200 px-3 py-2 rounded m-1 max-w-xs">

//                 {/* MESSAGE */}
//                 <p>{m.text}</p>

//                 {/* TIME */}
//                 <p className="text-[10px] text-gray-500 mt-1 text-right">
//                   {formatTime(m.createdAt)}
//                 </p>

//               </div>
//             </div>
//           ))}

//         </div>

//         {/* 🔥 INPUT */}
//         <div className="flex gap-2">
//           <input
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             className="border p-2 w-full rounded"
//             placeholder="Type message..."
//           />

//           <button
//             onClick={handleSend}
//             className="bg-indigo-600 text-white px-4 rounded"
//           >
//             Send
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Chat;


import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Chat() {
  const { id } = useParams(); // receiverId
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [receiverName, setReceiverName] = useState("");

  // ======================
  // 🔥 FETCH RECEIVER NAME
  // ======================
  const fetchReceiver = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:5000/api/users/${id}`
      // );

      const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/users/${id}`
);
      setReceiverName(res.data.name);
    } catch (error) {
      console.log("RECEIVER ERROR:", error);
    }
  };

  // ======================
  // 🔥 FETCH MESSAGES
  // ======================
  const fetchMessages = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:5000/api/messages/${user._id}/${id}`
      // );
      const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/messages/${user._id}/${id}`
);
      setMessages(res.data);
    } catch (error) {
      console.log("FETCH MESSAGE ERROR:", error);
    }
  };

  // ======================
  // 🔥 SEND MESSAGE
  // ======================
  const handleSend = async () => {
    if (!text.trim()) return;

    try {
      // await axios.post("http://localhost:5000/api/messages/send", {
      //   senderId: user._id,
      //   senderName: user.name,        // ✅ important
      //   receiverId: id,
      //   receiverName: receiverName,   // ✅ important
      //   text,
      // });
      await axios.post(
  "https://campus-connect-backend-uq59.onrender.com/api/messages/send",
  {
    senderId: user._id,
    senderName: user.name,
    receiverId: id,
    receiverName: receiverName,
    text,
  }
);

      setText("");
      fetchMessages();

    } catch (error) {
      console.log("SEND ERROR:", error);
    }
  };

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
  // 🔥 LOAD DATA
  // ======================
  useEffect(() => {
    fetchReceiver();
    fetchMessages();

    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);

  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-4 rounded shadow">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate("/chat-list")}>
            ←
          </button>

          <h2 className="text-lg font-semibold">
            {receiverName || "Chat"}
          </h2>
        </div>

        {/* MESSAGES */}
        <div className="h-80 overflow-y-auto mb-4 border p-2 rounded">

          {messages.map((m) => (
            <div
              key={m._id}
              className={
                m.senderId === user._id
                  ? "text-right"
                  : "text-left"
              }
            >
              <div className="inline-block bg-gray-200 px-3 py-2 rounded m-1 max-w-xs">

                {/* TEXT */}
                <p>{m.text}</p>

                {/* TIME */}
                <p className="text-[10px] text-gray-500 mt-1 text-right">
                  {formatTime(m.createdAt)}
                </p>

              </div>
            </div>
          ))}

        </div>

        {/* INPUT */}
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border p-2 w-full rounded"
            placeholder="Type message..."
          />

          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white px-4 rounded"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default Chat;