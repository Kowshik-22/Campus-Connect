import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AnonymousFeed() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  // ======================
  // 🔥 FETCH ONLY ANONYMOUS POSTS
  // ======================
  const fetchPosts = async () => {
    try {
    //   const res = await axios.get(
    //     // "http://localhost:5000/api/posts/all"
        
    //   );

    const res = await axios.get(
  "https://campus-connect-backend-uq59.onrender.com/api/posts/all"
);

      const anonymousPosts = res.data.filter(
        (p) => p.isAnonymous
      );

      setPosts(anonymousPosts);

    } catch (error) {
      console.log("ANON ERROR:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/dashboard")}>
            ←
          </button>

          <h2 className="text-xl font-semibold">
            🕵️ Anonymous Zone
          </h2>
        </div>

        {/* EMPTY */}
        {posts.length === 0 && (
          <p className="text-gray-500 text-center">
            No anonymous posts yet 😶
          </p>
        )}

        {/* POSTS */}
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-5 rounded-xl shadow mb-4"
          >
            <p className="font-semibold text-gray-700">
              🕵️ Anonymous
            </p>

            <p className="mt-2">{post.content}</p>

            {post.image && (
            //   <img
            //     src={`http://localhost:5000/${post.image}`}
            //     className="w-full rounded mt-3"
            //     alt=""
            //   />
            <img
  src={`https://campus-connect-backend-uq59.onrender.com/${post.image}`}
  className="w-full rounded mt-3"
  alt=""
/>
            )}

            {/* COMMENTS */}
            <div className="mt-3">
              {post.comments?.map((c, i) => (
                <p key={i} className="text-sm">
                  <b>
                    {c.isAnonymous ? "Anonymous" : c.userName}:
                  </b>{" "}
                  {c.text}
                </p>
              ))}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default AnonymousFeed;