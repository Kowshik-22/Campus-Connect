import axios from "axios";
import { useEffect, useState } from "react";

function Profile() {
  const [posts, setPosts] = useState([]);
  const [image, setImage] = useState(null);
  const [bio, setBio] = useState("");
  const [userData, setUserData] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // ======================
  // 🔥 AVATARS
  // ======================
  const boyAvatars = [
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=knight",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=archer",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=warrior",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=samurai",
  ];

  const girlAvatars = [
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=witch",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=oracle",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=shaman",
    "https://api.dicebear.com/7.x/pixel-art/svg?seed=alchemist",
  ];

  // ======================
  // 🔥 FETCH USER DATA
  // ======================
  // const fetchUser = async () => {
  //   try {
  //     const res = await axios.get(
  //       `http://localhost:5000/api/users/${user._id}`
  //     );
  //     setUserData(res.data);
  //     setBio(res.data.bio || "");
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const fetchUser = async () => {
  try {
    const res = await axios.get(
      `https://campus-connect-backend-uq59.onrender.com/api/users/${user._id}`
    );

    setUserData(res.data);
    setBio(res.data.bio || "");

  } catch (error) {
    console.log(error);
  }
};

  // ======================
  // 🔥 FETCH POSTS
  // ======================
  // const fetchMyPosts = async () => {
  //   try {
  //     const res = await axios.get("http://localhost:5000/api/posts/all");

  //     const myPosts = res.data.filter(
  //       (post) => post.userId === user._id
  //     );

  //     setPosts(myPosts);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const fetchMyPosts = async () => {
  try {
    const res = await axios.get(
      "https://campus-connect-backend-uq59.onrender.com/api/posts/all"
    );

    const myPosts = res.data.filter(
      (post) => post.userId === user._id
    );

    setPosts(myPosts);
  } catch (error) {
    console.log(error);
  }
};

  // ======================
  // 🔥 UPDATE BIO
  // ======================
  // const handleBioUpdate = async () => {
  //   try {
  //     const res = await axios.put(
  //       `http://localhost:5000/api/users/${user._id}`,
  //       { bio }
  //     );

  //     localStorage.setItem("user", JSON.stringify(res.data));
  //     setUserData(res.data);
  //     alert("Bio updated ✅");

  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleBioUpdate = async () => {
  try {
    const res = await axios.put(
      `https://campus-connect-backend-uq59.onrender.com/api/users/${user._id}`,
      { bio }
    );

    localStorage.setItem("user", JSON.stringify(res.data));
    setUserData(res.data);
    alert("Bio updated ✅");

  } catch (error) {
    console.log(error);
  }
};
  // ======================
  // 🔥 UPLOAD PROFILE PIC
  // ======================
  const handleUpload = async () => {
    if (!image) return alert("Select image");

    const formData = new FormData();
    formData.append("image", image);

    try {
      // const res = await axios.post(
      //   `http://localhost:5000/api/upload/${user._id}`,
      //   formData
       const res = await axios.post(
      `https://campus-connect-backend-uq59.onrender.com/api/upload/${user._id}`,
      formData
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      fetchUser();

    } catch (error) {
      console.log(error);
      alert("Upload failed ❌");
    }
  };

  // ======================
  // 🔥 SELECT AVATAR
  // ======================
  // const handleAvatar = async (avatar) => {
  //   try {
  //     const res = await axios.put(
  //       `http://localhost:5000/api/users/avatar/${user._id}`,
  //       { avatar }
  //     );

  //     localStorage.setItem("user", JSON.stringify(res.data));
  //     fetchUser();

  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleAvatar = async (avatar) => {
  try {
    const res = await axios.put(
      `https://campus-connect-backend-uq59.onrender.com/api/users/avatar/${user._id}`,
      { avatar }
    );

    localStorage.setItem("user", JSON.stringify(res.data));
    fetchUser();

  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchUser();
    fetchMyPosts();
  }, []);

  if (!userData) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* 🔥 PROFILE CARD */}
        <div className="bg-white p-6 rounded-2xl shadow text-center mb-6">

          {/* PROFILE IMAGE */}
          <div className="w-24 h-24 mx-auto mb-3">
            {userData.profilePic ? (
              // <img
              //   src={`http://localhost:5000/${userData.profilePic}`}
              //   className="w-full h-full rounded-full object-cover"
              //   alt=""
              // />
              <img
  src={`https://campus-connect-backend-uq59.onrender.com/${userData.profilePic}`}
  className="w-full h-full rounded-full object-cover"
  alt=""
/>

            ) : userData.avatar ? (
              <img
                src={userData.avatar}
                className="w-full h-full rounded-full"
                alt=""
              />
            ) : (
              <div className="bg-indigo-600 w-full h-full rounded-full flex items-center justify-center text-white text-xl">
                {userData.name.charAt(0)}
              </div>
            )}
          </div>

          <h2 className="text-xl font-semibold">{userData.name}</h2>
          <p className="text-gray-500">{userData.email}</p>

          {/* 🔥 FOLLOW STATS */}
          <div className="flex justify-center gap-6 mt-4">
            <div>
              <p className="font-bold">{userData.followers?.length || 0}</p>
              <p className="text-sm text-gray-500">Followers</p>
            </div>
            <div>
              <p className="font-bold">{userData.following?.length || 0}</p>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>

          {/* 🔥 BIO */}
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full border p-2 mt-4 rounded"
            placeholder="Write your bio..."
          />

          <button
            onClick={handleBioUpdate}
            className="bg-indigo-600 text-white px-4 py-2 rounded mt-2"
          >
            Update Bio
          </button>

          {/* 🔥 IMAGE UPLOAD */}
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="mt-3"
          />

          <button
            onClick={handleUpload}
            className="bg-indigo-600 text-white px-4 py-2 rounded mt-2"
          >
            Upload Image
          </button>

          {/* 🔥 AVATAR SECTION */}
          <div className="mt-6">

            <p className="text-sm text-gray-600 mb-2">
              Or choose avatar
            </p>

            <div className="grid grid-cols-4 gap-3 mb-4">
              {boyAvatars.map((a, i) => (
                <img
                  key={i}
                  src={a}
                  onClick={() => handleAvatar(a)}
                  className="cursor-pointer rounded-full border hover:scale-110 transition"
                />
              ))}
            </div>

            <div className="grid grid-cols-4 gap-3">
              {girlAvatars.map((a, i) => (
                <img
                  key={i}
                  src={a}
                  onClick={() => handleAvatar(a)}
                  className="cursor-pointer rounded-full border hover:scale-110 transition"
                />
              ))}
            </div>

          </div>

        </div>

        {/* 🔥 USER POSTS */}
        {posts.map((post) => (
          <div key={post._id} className="bg-white p-5 rounded-2xl shadow mb-4">

            <p>{post.content}</p>

            {/* 🔥 IMAGE */}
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

            <div className="text-sm text-gray-500 mt-2">
              ❤️ {post.likes?.length || 0}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Profile;