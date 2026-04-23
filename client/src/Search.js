// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Search() {
//   const [query, setQuery] = useState("");
//   const [users, setUsers] = useState([]);

//   const navigate = useNavigate();

//   const handleSearch = async () => {
//     if (!query.trim()) return;

//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/users/search?q=${query}`
//       );

//       setUsers(res.data || []);

//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <div className="max-w-xl mx-auto">

//         {/* 🔍 SEARCH BAR */}
//         <div className="bg-white p-4 rounded-xl shadow mb-6 flex gap-2">
//           <input
//             type="text"
//             placeholder="Search users..."
//             className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
//             value={query}
//             onChange={(e) => {
//               setQuery(e.target.value);
//               if (e.target.value === "") setUsers([]);
//             }}
//           />

//           <button
//             onClick={handleSearch}
//             className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-700 transition"
//           >
//             Search
//           </button>
//         </div>

//         {/* ❌ NO USERS FOUND */}
//         {users.length === 0 && query && (
//           <div className="text-center text-gray-500 mt-4">
//             No users found 😕
//           </div>
//         )}

//         {/* 🔥 RESULTS */}
//         {users.map((user) => (
//           <div
//             key={user._id}
//             onClick={() => navigate(`/user/${user._id}`)}
//             className="bg-white p-4 rounded-xl shadow mb-3 flex items-center gap-3 cursor-pointer hover:scale-[1.02] transition"
//           >

//             {/* PROFILE IMAGE */}
//             <div className="w-10 h-10">
//               {user.profilePic ? (
//                 <img
//                   src={`http://localhost:5000/${user.profilePic}`}
//                   className="w-full h-full rounded-full object-cover"
//                   alt="profile"
//                 />
//               ) : user.avatar ? (
//                 <img
//                   src={user.avatar}
//                   className="w-full h-full rounded-full"
//                   alt="avatar"
//                 />
//               ) : (
//                 <div className="w-full h-full bg-indigo-600 rounded-full flex items-center justify-center">
//                   <span className="text-white font-semibold">
//                     {user.name.charAt(0)}
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* USER INFO */}
//             <div>
//               <p className="font-semibold text-gray-800">{user.name}</p>
//               <p className="text-sm text-gray-500">{user.email}</p>
//             </div>

//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }

// export default Search;


import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const BASE_URL = "https://campus-connect-backend-uq59.onrender.com";

function Search() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("user"));

  const handleSearch = async () => {
    if (!query.trim()) return;

    // const res = await axios.get(
    //   `http://localhost:5000/api/users/search?q=${query}`
    // );

    const res = await axios.get(
  `https://campus-connect-backend-uq59.onrender.com/api/users/search?q=${query}`
);

    setUsers(res.data || []);
  };

  const handleFollow = async (id) => {
    // await axios.put(
    //   `http://localhost:5000/api/users/follow/${id}`,
    //   { userId: currentUser._id }
    // );
    await axios.put(
  `https://campus-connect-backend-uq59.onrender.com/api/users/follow/${id}`,
  { userId: currentUser._id }
);

    setUsers((prev) =>
      prev.map((u) => {
        if (u._id === id) {
          const isFollowing = u.followers?.includes(currentUser._id);

          return {
            ...u,
            followers: isFollowing
              ? u.followers.filter((f) => f !== currentUser._id)
              : [...(u.followers || []), currentUser._id],
          };
        }
        return u;
      })
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* 🔍 SEARCH BAR */}
        <div className="bg-white p-4 rounded-2xl shadow mb-6 flex gap-2">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!e.target.value) setUsers([]);
            }}
            className="flex-1 p-2 border rounded-xl"
            placeholder="Search users..."
          />

          <button
            onClick={handleSearch}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl"
          >
            Search
          </button>
        </div>

        {/* ❌ NO USERS */}
        {users.length === 0 && query && (
          <p className="text-center text-gray-500">No users found 😕</p>
        )}

        {/* 🔥 USERS LIST */}
        {users.map((user) => (
          <div
            key={user._id}
            className="bg-white p-5 rounded-2xl shadow mb-4 flex justify-between items-center hover:scale-[1.01] transition"
          >

            {/* LEFT SIDE (PROFILE) */}
            <div
              onClick={() => navigate(`/user/${user._id}`)}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-12 h-12">
                {user.profilePic ? (
                  // <img
                  //   src={`http://localhost:5000/${user.profilePic}`}
                  //   className="w-full h-full rounded-full object-cover"
                  //   alt=""
                  // />
                  <img
  src={`${BASE_URL}/${user.profilePic}`}
  className="w-full h-full rounded-full object-cover"
  alt=""
/>
                ) : user.avatar ? (
                  <img
                    src={user.avatar}
                    className="w-full h-full rounded-full"
                    alt=""
                  />
                ) : (
                  <div className="w-full h-full bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0)}
                  </div>
                )}
              </div>

              <div>
                <p className="font-semibold text-gray-800">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500">
                  {user.email}
                </p>
              </div>
            </div>

            {/* 🔥 FOLLOW BUTTON */}
            {currentUser._id !== user._id && (
              <button
                onClick={() => handleFollow(user._id)}
                className="bg-indigo-600 text-white px-4 py-1 rounded-xl hover:bg-indigo-700"
              >
                {user.followers?.includes(currentUser._id)
                  ? "Unfollow"
                  : "Follow"}
              </button>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default Search;