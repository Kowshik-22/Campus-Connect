import axios from "axios";
import { useEffect, useState } from "react";

function LostAndFound() {
  const [items, setItems] = useState([]);
  const [file, setFile] = useState(null); // 🔥 NEW
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    type: "lost",
    contact: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  // ======================
  // 🔥 FETCH ITEMS
  // ======================
  const fetchItems = async () => {
    try {
    //   const res = await axios.get(
    //     "http://localhost:5000/api/lost/all"
    //   );
    const res = await axios.get(
  "https://campus-connect-backend-uq59.onrender.com/api/lost/all"
);
      setItems(res.data);
    } catch (error) {
      console.log("FETCH ERROR:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // ======================
  // 🔥 CREATE POST (WITH IMAGE)
  // ======================
  const handleSubmit = async () => {
    if (!form.title.trim()) return;

    try {
      let imagePath = "";

      // 🔥 upload image if exists
      if (file) {
        const formData = new FormData();
        formData.append("image", file);

        // const uploadRes = await axios.post(
        //   "http://localhost:5000/api/upload/post",
        //   formData
        // );
        const uploadRes = await axios.post(
  "https://campus-connect-backend-uq59.onrender.com/api/upload/post",
  formData);

        imagePath = uploadRes.data.filePath;
      }

    //   await axios.post("http://localhost:5000/api/lost/create", {
    //     ...form,
    //     image: imagePath,
    //     userId: user._id,
    //     userName: user.name,
    //   });
    await axios.post(
  "https://campus-connect-backend-uq59.onrender.com/api/lost/create",
  {
    ...form,
    image: imagePath,
    userId: user._id,
    userName: user.name,
  }
);



      // RESET
      setForm({
        title: "",
        description: "",
        location: "",
        type: "lost",
        contact: "",
      });

      setFile(null);

      fetchItems();

    } catch (error) {
      console.log("CREATE ERROR:", error);
    }
  };

  // ======================
  // 🔥 MARK AS FOUND
  // ======================
//   const handleResolve = async (id) => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/lost/resolve/${id}`
//       );
//       fetchItems();
//     } catch (error) {
//       console.log("RESOLVE ERROR:", error);
//     }
//   };
const handleResolve = async (id) => {
  try {
    await axios.put(
      `https://campus-connect-backend-uq59.onrender.com/api/lost/resolve/${id}`
    );
    fetchItems();
  } catch (error) {
    console.log("RESOLVE ERROR:", error);
  }
};

  // ======================
  // 🔥 DELETE
  // ======================
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(
//         `http://localhost:5000/api/lost/${id}`
//       );
//       fetchItems();
//     } catch (error) {
//       console.log("DELETE ERROR:", error);
//     }
//   };
const handleDelete = async (id) => {
  try {
    await axios.delete(
      `https://campus-connect-backend-uq59.onrender.com/api/lost/${id}`
    );
    fetchItems();
  } catch (error) {
    console.log("DELETE ERROR:", error);
  }
};


  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-2xl mx-auto">

        {/* HEADER */}
        <h2 className="text-xl font-bold mb-4">
          📍 Lost & Found
        </h2>

        {/* ======================
            🔥 FORM
        ====================== */}
        <div className="bg-white p-4 rounded shadow mb-6">

          <input
            placeholder="Title (e.g., Lost Wallet)"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="border p-2 w-full mb-2 rounded"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="border p-2 w-full mb-2 rounded"
          />

          <input
            placeholder="Location (Library, Block A...)"
            value={form.location}
            onChange={(e) =>
              setForm({ ...form, location: e.target.value })
            }
            className="border p-2 w-full mb-2 rounded"
          />

          <input
            placeholder="Contact (phone/email)"
            value={form.contact}
            onChange={(e) =>
              setForm({ ...form, contact: e.target.value })
            }
            className="border p-2 w-full mb-2 rounded"
          />

          {/* 🔥 FILE INPUT */}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="mb-3"
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="border p-2 w-full mb-3 rounded"
          >
            <option value="lost">🔴 Lost</option>
            <option value="found">🟢 Found</option>
          </select>

          <button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Post
          </button>
        </div>

        {/* ======================
            🔥 ITEMS LIST
        ====================== */}
        {items.length === 0 && (
          <p className="text-center text-gray-500">
            No items posted yet 😕
          </p>
        )}

        {items.map((item) => (
          <div
            key={item._id}
            className={`bg-white p-4 mb-3 rounded shadow ${
              item.isResolved ? "opacity-60" : ""
            }`}
          >
            <h3 className="font-bold text-lg">
              {item.type === "lost"
                ? "🔴 Lost"
                : "🟢 Found"}{" "}
              - {item.title}
            </h3>

            {/* STATUS */}
            {item.isResolved && (
              <p className="text-green-600 font-semibold">
                ✅ Resolved
              </p>
            )}

            <p className="mt-2">{item.description}</p>

            {/* 🔥 IMAGE DISPLAY */}
            {item.image && (
            //   <img
            //     src={`http://localhost:5000/${item.image}`}
            //     className="w-full rounded mt-2"
            //     alt=""
            //   />
            <img
  src={`https://campus-connect-backend-uq59.onrender.com/${item.image}`}
  className="w-full rounded mt-2"
  alt=""
/>
            )}

            <p className="text-sm text-gray-500 mt-1">
              📍 {item.location}
            </p>

            <p className="text-sm mt-1">
              📞 {item.contact}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Posted by {item.userName}
            </p>

            {/* OWNER CONTROLS */}
            {item.userId === user._id && (
              <div className="flex gap-2 mt-3">

                {!item.isResolved && (
                  <button
                    onClick={() => handleResolve(item._id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Mark as Found
                  </button>
                )}

                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default LostAndFound;