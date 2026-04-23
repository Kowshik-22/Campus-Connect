import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  // const handleReset = async () => {
  //   if (!otp || !newPassword) {
  //     alert("Fill all fields");
  //     return;
  //   }

  //   try {
  //     await axios.post(
  //       "http://localhost:5000/api/users/reset-password",
  //       {
  //         email,
  //         otp,
  //         newPassword,
  //       }
  //     );

  //     alert("Password reset successful 🎉");
  //     navigate("/");

  //   } catch (error) {
  //     alert(error.response?.data || "Reset failed ❌");
  //   }
  // };

  const handleReset = async () => {
  if (!otp || !newPassword) {
    alert("Fill all fields");
    return;
  }

  try {
    await axios.post(
      "https://campus-connect-backend-uq59.onrender.com/api/users/reset-password",
      {
        email,
        otp,
        newPassword,
      }
    );

    alert("Password reset successful 🎉");
    navigate("/");

  } catch (error) {
    alert(error.response?.data || "Reset failed ❌");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow w-full max-w-md">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Reset Password
        </h2>

        {/* EMAIL DISPLAY */}
        <input
          type="text"
          value={email}
          disabled
          className="w-full p-3 border rounded-xl mb-4 bg-gray-100"
        />

        {/* 🔥 OTP INPUT (IMPORTANT FIX) */}
        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full p-3 border rounded-xl mb-4"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="New Password"
          className="w-full p-3 border rounded-xl mb-4"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl"
        >
          Reset Password
        </button>

      </div>
    </div>
  );
}

export default ResetPassword;