import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // const handleRegister = async () => {
  //   try {
  //     await axios.post(
  //       "http://localhost:5000/api/users/register",
  //       { name, email, password },
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       }
  //     );

  //     alert("Registered successfully 🚀");

  //     // redirect to login
  //     navigate("/");

  //   } catch (error) {
  //     console.log(error);
  //     alert(
  //       error.response?.data?.message ||
  //       error.message ||
  //       "Something went wrong"
  //     );
  //   }
  // };

  const handleRegister = async () => {
  try {
    await axios.post(
      "https://campus-connect-backend-uq59.onrender.com/api/users/register",
      { name, email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    alert("Registered successfully 🚀");

    // redirect to login
    navigate("/");

  } catch (error) {
    console.log(error);
    alert(
      error.response?.data?.message ||
      error.message ||
      "Something went wrong"
    );
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* HEADER */}
      <header className="w-full py-5 px-10 flex justify-between items-center bg-white/70 backdrop-blur-md shadow-sm">
        <h1 className="text-xl font-bold text-indigo-600 tracking-wide">
          Campus Connect
        </h1>
      </header>

      {/* REGISTER */}
      <div className="flex items-center justify-center h-[calc(100vh-80px)]">

        <div className="bg-white p-10 rounded-3xl shadow-lg w-96">

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Create Account ✨
          </h2>

          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 mb-4 border rounded-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 border rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-6 border rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleRegister}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg"
          >
            Register
          </button>

        </div>

      </div>

    </div>
  );
}

export default Register;