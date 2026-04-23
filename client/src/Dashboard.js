
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Dashboard() {
//   const [content, setContent] = useState("");
//   const [file, setFile] = useState(null);
//   const [posts, setPosts] = useState([]);
//   const [comments, setComments] = useState({});
//   const [notifCount, setNotifCount] = useState(0);
//   const [chatCount, setChatCount] = useState(0);
//   const [isAnonymous, setIsAnonymous] = useState(false);

//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   const formatDateTime = (date) => {
//     return new Date(date).toLocaleString("en-GB", {
//       day: "2-digit",
//       month: "2-digit",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: false,
//     });
//   };

//   // ================= FETCH =================
//   const fetchPosts = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/posts/all");

//       const following = user.following || [];

//       const filteredPosts = res.data.filter(
//         (post) =>
//           !post.isAnonymous &&
//           (post.userId === user._id ||
//             following.includes(post.userId))
//       );

//       setPosts(filteredPosts);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchNotifCount = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/notifications/count/${user._id}`
//       );
//       setNotifCount(res.data.count);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchChatCount = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/notifications/${user._id}`
//       );
//       const count = res.data.filter(
//         (n) => n.type === "message" && !n.isRead
//       ).length;
//       setChatCount(count);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     fetchPosts();
//     fetchNotifCount();
//     fetchChatCount();
//   }, []);

//   // ================= POST =================
//   const handlePost = async () => {
//     if (!content.trim() && !file) return;

//     try {
//       let imagePath = "";

//       if (file) {
//         const formData = new FormData();
//         formData.append("image", file);

//         const uploadRes = await axios.post(
//           "http://localhost:5000/api/upload/post",
//           formData
//         );

//         imagePath = uploadRes.data.filePath;
//       }

//       await axios.post("http://localhost:5000/api/posts/create", {
//         content,
//         image: imagePath,
//         userId: user._id,
//         userName: user.name,
//         userProfilePic: user.profilePic || "",
//         isAnonymous,
//       });

//       setContent("");
//       setFile(null);
//       setIsAnonymous(false);

//       fetchPosts();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // ================= LIKE =================
//   const handleLike = async (id) => {
//     await axios.put(`http://localhost:5000/api/posts/like/${id}`, {
//       userId: user._id,
//       userName: user.name,
//     });

//     fetchPosts();
//     fetchNotifCount();
//     fetchChatCount();
//   };

//   // ================= DELETE =================
//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:5000/api/posts/${id}`);
//     fetchPosts();
//   };

//   // ================= COMMENT =================
//   const handleComment = async (postId) => {
//     const text = comments[postId];
//     if (!text) return;

//     await axios.put(
//       `http://localhost:5000/api/posts/comment/${postId}`,
//       {
//         userId: user._id,
//         userName: user.name,
//         text,
//         isAnonymous: false,
//       }
//     );

//     setComments({ ...comments, [postId]: "" });
//     fetchPosts();
//   };

//   const sidebarItems = [
//     { name: "Anonymous", icon: "🕵️", path: "/anonymous" },
//     { name: "Profile", icon: "👤", path: "/profile" },
//     { name: "Search", icon: "🔍", path: "/search" },
//     { name: "Lost & Found", icon: "📍", path: "/lost-found" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">

//       {/* TOP NAV */}
//       <header className="w-full px-6 py-3 flex justify-between items-center bg-white shadow-sm border-b sticky top-0 z-50">
//         <div className="flex items-center gap-3">
//           <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
//             <span className="text-white font-bold text-lg">C</span>
//           </div>
//           <span className="text-lg font-semibold text-gray-800">
//             Campus Connect
//           </span>
//         </div>

//         <div className="flex items-center gap-3">
//           {/* Notifications */}
//           <div className="relative">
//             <button
//               onClick={() => navigate("/notifications")}
//               className="bg-gray-100 p-2 rounded-xl"
//             >
//               🔔
//             </button>
//             {notifCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
//                 {notifCount}
//               </span>
//             )}
//           </div>

//           {/* Chat */}
//           <div className="relative">
//             <button
//               onClick={() => navigate("/chat-list")}
//               className="bg-gray-100 p-2 rounded-xl"
//             >
//               💬
//             </button>
//             {chatCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs px-1.5 rounded-full">
//                 {chatCount}
//               </span>
//             )}
//           </div>

//           {/* Logout */}
//           <button
//             onClick={handleLogout}
//             className="bg-red-500 text-white px-4 py-2 rounded-xl"
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* BODY */}
//       <div className="flex flex-1">

//         {/* SIDEBAR */}
//         <aside className="w-56 bg-white border-r shadow-sm flex flex-col pt-6 px-3">
//           {sidebarItems.map((item) => (
//             <button
//               key={item.name}
//               onClick={() => navigate(item.path)}
//               className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-indigo-50"
//             >
//               {item.icon} {item.name}
//             </button>
//           ))}
//         </aside>

//         {/* MAIN */}
//         <main className="flex-1 py-8 px-4">
//           <div className="max-w-2xl mx-auto">

//             {/* CREATE POST */}
//             <div className="bg-white p-5 rounded-2xl shadow mb-6">
//               <textarea
//                 placeholder="Share something..."
//                 className="w-full p-3 border rounded-xl mb-3"
//                 rows="3"
//                 value={content}
//                 onChange={(e) => setContent(e.target.value)}
//               />

//               {/* 🔥 ANONYMOUS */}
//               <div className="mb-3">
//                 <label className="flex items-center gap-2 text-sm">
//                   <input
//                     type="checkbox"
//                     checked={isAnonymous}
//                     onChange={() => setIsAnonymous(!isAnonymous)}
//                   />
//                   Post anonymously 🕵️
//                 </label>
//               </div>

//               <div className="flex justify-between items-center">
//                 <input
//                   type="file"
//                   onChange={(e) => setFile(e.target.files[0])}
//                 />

//                 <button
//                   onClick={handlePost}
//                   className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
//                 >
//                   Post
//                 </button>
//               </div>
//             </div>

//             {/* POSTS */}
//             {posts.map((post) => (
//               <div key={post._id} className="bg-white p-5 rounded-2xl shadow mb-4">

//                 <div className="flex items-center gap-3 mb-2">
//                   <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
//                     {post.userName?.charAt(0)}
//                   </div>

//                   <div>
//                     <p className="font-semibold">{post.userName}</p>
//                     <p className="text-sm text-gray-500">
//                       {formatDateTime(post.createdAt)}
//                     </p>
//                   </div>
//                 </div>

//                 <p>{post.content}</p>

//                 {post.image && (
//                   <img
//                     src={`http://localhost:5000/${post.image}`}
//                     className="w-full rounded mt-2"
//                     alt=""
//                   />
//                 )}

//                 <div className="flex justify-between mt-3">
//                   <button onClick={() => handleLike(post._id)}>
//                     ❤️ {post.likes?.length || 0}
//                   </button>

//                   {post.userId === user._id && (
//                     <button onClick={() => handleDelete(post._id)}>
//                       🗑️
//                     </button>
//                   )}
//                 </div>

//                 <div className="mt-2">
//                   {post.comments?.map((c, i) => (
//                     <p key={i}>
//                       <b>{c.userName}:</b> {c.text}
//                     </p>
//                   ))}
//                 </div>

//                 <div className="flex gap-2 mt-2">
//                   <input
//                     value={comments[post._id] || ""}
//                     onChange={(e) =>
//                       setComments({
//                         ...comments,
//                         [post._id]: e.target.value,
//                       })
//                     }
//                     className="border p-2 rounded w-full"
//                     placeholder="Add comment..."
//                   />

//                   <button
//                     onClick={() => handleComment(post._id)}
//                     className="bg-indigo-600 text-white px-3 rounded"
//                   >
//                     Send
//                   </button>
//                 </div>

//               </div>
//             ))}

//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;





import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [notifCount, setNotifCount] = useState(0);
  const [chatCount, setChatCount] = useState(0);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const fetchPosts = async () => {
    try {
      // const res = await axios.get("http://localhost:5000/api/posts/all");
      const res = await axios.get(
  "https://campus-connect-backend-uq59.onrender.com/api/posts/all"
);
      const following = user.following || [];
      const filteredPosts = res.data.filter(
        (post) =>
          !post.isAnonymous &&
          (post.userId === user._id || following.includes(post.userId))
      );
      setPosts(filteredPosts);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotifCount = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:5000/api/notifications/count/${user._id}`
      // );
      const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/notifications/count/${user._id}`
);

      setNotifCount(res.data.count);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchChatCount = async () => {
    try {
      // const res = await axios.get(
      //   `http://localhost:5000/api/notifications/${user._id}`
      // );
      const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/notifications/${user._id}`
);

      const count = res.data.filter(
        (n) => n.type === "message" && !n.isRead
      ).length;
      setChatCount(count);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePost = async () => {
    if (!content.trim() && !file) return;

    try {
      let imagePath = "";

      if (file) {
        const formData = new FormData();
        formData.append("image", file);

        // const uploadRes = await axios.post(
        //   "http://localhost:5000/api/upload/post",
        //   formData
        // );
        const uploadRes = await axios.post(
  "https://campus-connect-backend-uq59.onrender.com/api/upload/post",
  formData
);

        imagePath = uploadRes.data.filePath;
      }

      // await axios.post("http://localhost:5000/api/posts/create", {
      //   content,
      //   image: imagePath,
      //   userId: user._id,
      //   userName: user.name,
      //   userProfilePic: user.profilePic || "",
      //   isAnonymous,
      // });
      await axios.post(
  "https://campus-connect-backend-uq59.onrender.com/api/posts/create",
  {
    content,
    image: imagePath,
    userId: user._id,
    userName: user.name,
    userProfilePic: user.profilePic || "",
    isAnonymous,
  }
);

      setContent("");
      setFile(null);
      setIsAnonymous(false);

      fetchPosts();
    } catch (error) {
      console.log(error);
    }
  };

  // const handleLike = async (id) => {
  //   await axios.put(`http://localhost:5000/api/posts/like/${id}`, {
  //     userId: user._id,
  //     userName: user.name,
  //   });
  //   fetchPosts();
  //   fetchNotifCount();
  //   fetchChatCount();
  // };
  const handleLike = async (id) => {
  await axios.put(
    `https://campus-connect-backend-uq59.onrender.com/api/posts/like/${id}`,
    {
      userId: user._id,
      userName: user.name,
    }
  );

  fetchPosts();
  fetchNotifCount();
  fetchChatCount();
};

  // const handleDelete = async (id) => {
  //   await axios.delete(`http://localhost:5000/api/posts/${id}`);
  //   fetchPosts();
  // };
  const handleDelete = async (id) => {
  await axios.delete(
    `https://campus-connect-backend-uq59.onrender.com/api/posts/${id}`
  );
  fetchPosts();
};

  // const handleComment = async (postId) => {
  //   const text = comments[postId];
  //   if (!text) return;

  //   await axios.put(`http://localhost:5000/api/posts/comment/${postId}`, {
  //     userId: user._id,
  //     userName: user.name,
  //     text,
  //     isAnonymous: false,
  //   });

  //   setComments({ ...comments, [postId]: "" });
  //   fetchPosts();
  // };
  const handleComment = async (postId) => {
  const text = comments[postId];
  if (!text) return;

  await axios.put(
    `https://campus-connect-backend-uq59.onrender.com/api/posts/comment/${postId}`,
    {
      userId: user._id,
      userName: user.name,
      text,
      isAnonymous: false,
    }
  );

  setComments({ ...comments, [postId]: "" });
  fetchPosts();
};

  useEffect(() => {
    fetchPosts();
    fetchNotifCount();
    fetchChatCount();
  }, []);

  const sidebarItems = [
    { name: "Anonymous", icon: "🕵️", path: "/anonymous" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Search", icon: "🔍", path: "/search" },
    { name: "Lost & Found", icon: "📍", path: "/lost-found" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* NAVBAR */}
      <header className="w-full px-6 py-3 flex justify-between items-center bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-lg font-semibold text-gray-800">
            Campus Connect
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button onClick={() => navigate("/notifications")}>🔔</button>
            {notifCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {notifCount}
              </span>
            )}
          </div>

          <div className="relative">
            <button onClick={() => navigate("/chat-list")}>💬</button>
            {chatCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 rounded-full">
                {chatCount}
              </span>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-xl"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">

        {/* SIDEBAR */}
        <aside className="w-56 bg-white border-r shadow-sm flex flex-col justify-between">
          <div className="pt-6 px-3">
            {sidebarItems.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50"
              >
                {item.icon} {item.name}
              </button>
            ))}
          </div>

          <div className="p-3 border-t">
            <div className="flex items-center gap-3 p-3 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                {user.name?.charAt(0)}
              </div>
              <p className="text-sm font-semibold">{user.name}</p>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 p-6 max-w-2xl mx-auto">

          {/* CREATE POST */}
          <div className="bg-white p-5 rounded-2xl shadow mb-6">
            <textarea
              placeholder="Share something..."
              className="w-full p-3 border rounded-xl mb-3"
              rows="3"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            {/* 🔥 FIXED ANONYMOUS */}
            <label className="flex items-center gap-2 text-sm mb-3">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={() => setIsAnonymous(!isAnonymous)}
              />
              Post anonymously 🕵️
            </label>

            <div className="flex justify-between items-center">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
              />

              <button
                onClick={handlePost}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
              >
                Post
              </button>
            </div>
          </div>

          {/* POSTS */}
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-5 rounded-2xl shadow mb-4">

              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  {post.userName?.charAt(0)}
                </div>

                <div>
                  <p className="font-semibold">{post.userName}</p>
                  <p className="text-sm text-gray-500">
                    {formatDateTime(post.createdAt)}
                  </p>
                </div>
              </div>

              <p>{post.content}</p>

              
              {post.image && (
  <img
    src={`https://campus-connect-backend-uq59.onrender.com/${post.image}`}
    className="w-full rounded mt-2"
    alt=""
  />
)}

              <div className="flex justify-between mt-3">
                <button onClick={() => handleLike(post._id)}>
                  ❤️ {post.likes?.length || 0}
                </button>

                {post.userId === user._id && (
                  <button onClick={() => handleDelete(post._id)}>
                    🗑️
                  </button>
                )}
              </div>

              <div className="mt-2">
                {post.comments?.map((c, i) => (
                  <p key={i}>
                    <b>{c.userName}:</b> {c.text}
                  </p>
                ))}
              </div>

              <div className="flex gap-2 mt-2">
                <input
                  value={comments[post._id] || ""}
                  onChange={(e) =>
                    setComments({
                      ...comments,
                      [post._id]: e.target.value,
                    })
                  }
                  className="border p-2 rounded w-full"
                  placeholder="Add comment..."
                />

                <button
                  onClick={() => handleComment(post._id)}
                  className="bg-indigo-600 text-white px-3 rounded"
                >
                  Send
                </button>
              </div>

            </div>
          ))}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;