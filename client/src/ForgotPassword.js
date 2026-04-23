import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    if (!email.trim()) return alert("Enter email");

    // try {
    //   setLoading(true);
    //   await axios.post("http://localhost:5000/api/users/send-otp", { email });
    //   alert("OTP sent to your email 📧");
    //   navigate("/reset-password", { state: { email } });
    //}
     try {
  setLoading(true);

  await axios.post(
    "https://campus-connect-backend-uq59.onrender.com/api/users/send-otp",
    { email }
  );

  alert("OTP sent to your email 📧");
  navigate("/reset-password", { state: { email } });

} catch (err) {
      alert(err.response?.data || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border p-3 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleSendOtp}
          className="w-full bg-indigo-600 text-white py-2 rounded"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;