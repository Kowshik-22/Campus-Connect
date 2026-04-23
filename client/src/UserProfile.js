import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UserProfile() {
  const { id } = useParams(); // profile user id
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [userData, setUserData] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  // ======================
  // 🔥 FETCH USER
  // ======================
  // const fetchUser = async () => {
  //   try {
  //     const res = await axios.get(
  //       `http://localhost:5000/api/users/${id}`
  //     );
  //     setUserData(res.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const fetchUser = async () => {
  try {
    const res = await axios.get(
      `https://campus-connect-backend-uq59.onrender.com/api/users/${id}`
    );
    setUserData(res.data);
  } catch (error) {
    console.log(error);
  }
};

  // ======================
  // 🔥 FETCH POSTS
  // ======================
  const fetchPosts = async () => {
    try {
      // const res = await axios.get(
      //   "http://localhost:5000/api/posts/all"
      // );
      const res = await axios.get(
  "https://campus-connect-backend-uq59.onrender.com/api/posts/all"
);

      const userPosts = res.data.filter(
        (p) => p.userId === id
      );

      setPosts(userPosts);

    } catch (error) {
      console.log(error);
    }
  };

  // ======================
  // 🔥 FOLLOW / UNFOLLOW
  // ======================
  const handleFollow = async () => {
    try {
      // await axios.put(
      //   `http://localhost:5000/api/users/follow/${id}`,
      //   { userId: currentUser._id }
      // );
      await axios.put(
  `https://campus-connect-backend-uq59.onrender.com/api/users/follow/${id}`,
  { userId: currentUser._id }
);

      fetchUser();

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchPosts();
  }, [id]);

  if (!userData) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* 🔥 USER CARD */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6 text-center">

          {/* PROFILE IMAGE */}
          <div className="w-24 h-24 mx-auto mb-3">
            {userData.profilePic ? (
              // <img
              //   src={`http://localhost:5000/${userData.profilePic}`}
              //   alt=""
              //   className="rounded-full w-full h-full object-cover"
              // />
              <img
  src={`https://campus-connect-backend-uq59.onrender.com/${userData.profilePic}`}
  alt=""
  className="rounded-full w-full h-full object-cover"
/>
            ) : userData.avatar ? (
              <img
                src={userData.avatar}
                alt=""
                className="rounded-full w-full h-full"
              />
            ) : (
              <div className="bg-indigo-600 w-full h-full rounded-full flex items-center justify-center text-white text-xl">
                {userData.name.charAt(0)}
              </div>
            )}
          </div>

          <h2 className="text-xl font-semibold">{userData.name}</h2>
          <p className="text-gray-500">{userData.email}</p>

          {/* 🔥 BIO */}
          {userData.bio && (
            <p className="mt-2 text-gray-700">{userData.bio}</p>
          )}

          {/* 🔥 FOLLOW STATS */}
          <div className="flex justify-center gap-6 mt-4">
            <div>
              <p className="font-bold">
                {userData.followers?.length || 0}
              </p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>

            <div>
              <p className="font-bold">
                {userData.following?.length || 0}
              </p>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>

          {/* 🔥 ACTION BUTTONS */}
          {currentUser._id !== id && (
            <div className="mt-4 flex justify-center gap-3">

              <button
                onClick={handleFollow}
                className="bg-indigo-600 text-white px-4 py-2 rounded"
              >
                {userData.followers?.includes(currentUser._id)
                  ? "Unfollow"
                  : "Follow"}
              </button>

              <button
                onClick={() => navigate(`/chat/${id}`)}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Message
              </button>

            </div>
          )}

        </div>

        {/* 🔥 POSTS */}
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-5 rounded-2xl shadow mb-4"
          >

            {/* HEADER */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10">
                {post.userProfilePic ? (
                  // <img
                  //   src={`http://localhost:5000/${post.userProfilePic}`}
                  //   className="w-full h-full rounded-full object-cover"
                  //   alt=""
                  // />
                  <img
  src={`https://campus-connect-backend-uq59.onrender.com/${post.userProfilePic}`}
  className="w-full h-full rounded-full object-cover"
  alt=""
/>
                ) : post.userAvatar ? (
                  <img
                    src={post.userAvatar}
                    className="w-full h-full rounded-full"
                    alt=""
                  />
                ) : (
                  <div className="bg-indigo-600 w-full h-full rounded-full flex items-center justify-center text-white">
                    {post.userName.charAt(0)}
                  </div>
                )}
              </div>

              <div>
                <p className="font-semibold">{post.userName}</p>
                <p className="text-xs text-gray-400">
                  {new Date(post.createdAt).toLocaleString("en-GB", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            {/* CONTENT */}
            <p>{post.content}</p>

            {/* IMAGE */}
            {post.image && (
              // <img
              //   src={`http://localhost:5000/${post.image}`}
              //   className="w-full rounded mt-2"
              //   alt=""
              // />
              <img
  src={`https://campus-connect-backend-uq59.onrender.com/${post.image}`}
  className="w-full rounded mt-2"
  alt=""
/>
            )}

            {/* LIKES */}
            <div className="mt-2 text-gray-500 text-sm">
              ❤️ {post.likes?.length || 0}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default UserProfile;